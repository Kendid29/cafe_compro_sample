import { spawn } from "node:child_process";
import os from "node:os";
import path from "node:path";
import qrcode from "qrcode-terminal";

const ANSI_REGEX = /\x1b\[[0-9;]*m/g;
const IGNORED_IFACE_PREFIXES = ["docker", "br-", "veth", "virbr", "tun", "tap"];

function getLanIpv4Addresses() {
  const interfaces = os.networkInterfaces();
  const candidates = [];

  for (const [name, entries] of Object.entries(interfaces)) {
    if (!entries) continue;
    const isIgnored = IGNORED_IFACE_PREFIXES.some((prefix) =>
      name.startsWith(prefix)
    );
    if (isIgnored) continue;

    for (const entry of entries) {
      if (entry.family === "IPv4" && !entry.internal) {
        const isWifi = /^(wl|wlan|en0)/.test(name);
        candidates.push({ name, address: entry.address, isWifi });
      }
    }
  }

  candidates.sort((a, b) => Number(b.isWifi) - Number(a.isWifi));
  return candidates.map((c) => c.address);
}

function getPortFromArgs(args) {
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if ((arg === "-p" || arg === "--port") && args[i + 1]) {
      return args[i + 1];
    }
    if (arg.startsWith("--port=")) {
      return arg.slice("--port=".length);
    }
  }
  return process.env.PORT || "3000";
}

function hasHostnameArg(args) {
  return args.some(
    (arg) =>
      arg === "-H" ||
      arg === "--hostname" ||
      arg.startsWith("--hostname=") ||
      arg.startsWith("-H=")
  );
}

function printQrBanner(primaryUrl, alternateUrls) {
  console.log("\n  Mobile Preview (same Wi-Fi / LAN):");
  console.log(`  → ${primaryUrl}`);
  for (const alt of alternateUrls) {
    if (alt !== primaryUrl) {
      console.log(`  → ${alt}`);
    }
  }
  console.log("");
  qrcode.generate(primaryUrl, { small: true }, (qr) => {
    const indented = qr
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n");
    console.log(indented);
    console.log("  Scan QR code di atas dari kamera HP kamu.\n");
  });
}

const [, , mode = "dev", ...extraArgs] = process.argv;
const nextBin = path.resolve(process.cwd(), "node_modules", ".bin", "next");

const nextArgs = [mode];
if (mode === "dev" && !extraArgs.includes("--turbopack")) {
  nextArgs.push("--turbopack");
}
if (!hasHostnameArg(extraArgs)) {
  nextArgs.push("-H", "0.0.0.0");
}
nextArgs.push(...extraArgs);

const child = spawn(nextBin, nextArgs, {
  stdio: ["inherit", "pipe", "pipe"],
  shell: process.platform === "win32",
  env: {
    ...process.env,
    FORCE_COLOR: process.stdout.isTTY ? "1" : process.env.FORCE_COLOR ?? "0",
  },
});

let buffer = "";
let detectedNetworkUrl = null;
let detectedLocalUrl = null;
let qrPrinted = false;

function maybePrintQr() {
  if (qrPrinted) return;
  qrPrinted = true;

  const port =
    (detectedLocalUrl && new URL(detectedLocalUrl).port) ||
    (detectedNetworkUrl && new URL(detectedNetworkUrl).port) ||
    getPortFromArgs(extraArgs);

  const lanIps = getLanIpv4Addresses();
  const lanUrls = lanIps.map((ip) => `http://${ip}:${port}`);
  const primaryUrl =
    lanUrls[0] ||
    detectedNetworkUrl ||
    detectedLocalUrl ||
    `http://localhost:${port}`;

  printQrBanner(primaryUrl, lanUrls);
}

const fallbackTimer = setTimeout(maybePrintQr, 5000);
fallbackTimer.unref();

child.stdout.on("data", (chunk) => {
  process.stdout.write(chunk);
  buffer += chunk.toString("utf8");

  const clean = buffer.replace(ANSI_REGEX, "");
  const localMatch = clean.match(/Local:\s+(https?:\/\/[^\s]+)/);
  if (localMatch) {
    detectedLocalUrl = localMatch[1];
  }

  const networkMatch = clean.match(/Network:\s+(https?:\/\/[^\s]+)/);
  if (networkMatch) {
    detectedNetworkUrl = networkMatch[1];
  }

  if (/Ready in\s+/i.test(clean)) {
    clearTimeout(fallbackTimer);
    maybePrintQr();
  }
});

child.stderr.on("data", (chunk) => {
  process.stderr.write(chunk);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    child.kill(signal);
  });
}

child.on("exit", (code, signal) => {
  clearTimeout(fallbackTimer);
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
