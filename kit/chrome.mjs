// Finds a Chrome on this computer.
import { existsSync, readdirSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

export const findChrome = () => {
  const cache = [path.join(homedir(), "Library/Caches/ms-playwright"), path.join(homedir(), ".cache/ms-playwright"), path.join(process.env.LOCALAPPDATA ?? "", "ms-playwright")].filter(existsSync);
  const downloaded = cache.flatMap((r) => readdirSync(r).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse().flatMap((d) => ["chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing", "chrome-linux64/chrome", "chrome-linux/chrome", "chrome-win64/chrome.exe"].map((p) => path.join(r, d, p))));
  const found = [process.env.CHROME_PATH, ...downloaded, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "C:/Program Files/Google/Chrome/Application/chrome.exe"].find((p) => p && existsSync(p));
  if (!found) throw new Error("No Chrome found. Install it, or set CHROME_PATH to where it is.");
  return found;
};
