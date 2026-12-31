import { join } from "node:path";
import { chromium } from "playwright-core";
import config from "../hugo.yaml";
import { buildSite, publishedFile } from "./built-site.js";

const SITE_ORIGIN = new URL(config.baseURL).origin;
const ACTION_TIMEOUT = 10_000;
const PHONE = { width: 375, height: 812 };

export const BROWSER_START_TIMEOUT = 60_000;

function serveFile(route, root, pathname) {
  const file = publishedFile(root, pathname);
  return file ? route.fulfill({ path: join(root, file) }) : route.fulfill({ status: 404 });
}

function removeDialogSupport() {
  delete HTMLButtonElement.prototype.commandForElement;
  delete HTMLDialogElement.prototype.closedBy;
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("dialog").forEach((dialog) => dialog.removeAttribute("closedby"));
    document.querySelectorAll("button[command]").forEach((button) =>
      button.addEventListener("click", (event) => event.preventDefault(), { capture: true }),
    );
  });
}

export async function openBrowserSite() {
  const site = await buildSite();
  const browser = await chromium.launch({ channel: "chrome" });

  async function open(path, { isOlderBrowser = false, viewport = PHONE } = {}) {
    const context = await browser.newContext({ viewport });
    if (isOlderBrowser) await context.addInitScript(removeDialogSupport);
    await context.route("**/*", (route) => {
      const { origin, pathname } = new URL(route.request().url());
      return origin === SITE_ORIGIN ? serveFile(route, site.root, pathname) : route.abort();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(ACTION_TIMEOUT);
    await page.goto(new URL(path, SITE_ORIGIN).href);
    return { page, close: () => context.close() };
  }

  async function close() {
    await browser.close();
    await site.remove();
  }

  return { open, close };
}
