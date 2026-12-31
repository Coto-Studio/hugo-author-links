import { afterAll, afterEach, beforeAll, describe, expect, test } from "bun:test";
import { BROWSER_START_TIMEOUT, openBrowserSite } from "./browser-site.js";

let browserSite;
let visit;

beforeAll(async () => {
  browserSite = await openBrowserSite();
}, BROWSER_START_TIMEOUT);

afterEach(() => visit?.close());
afterAll(() => browserSite?.close());

const dismissals = {
  "close button": (page) => page.locator(".signup-close").click(),
  backdrop: (page) => page.mouse.click(5, 5),
  "Escape key": (page) => page.keyboard.press("Escape"),
};

describe.each([
  ["current browser", false],
  ["browser without dialog commands", true],
])("signup in a %s", (_, isOlderBrowser) => {
  test.each([".signup-button", "button.card"])("opens from %s", async (trigger) => {
    visit = await browserSite.open("/", { isOlderBrowser });
    const dialog = visit.page.locator("#signup");
    expect(await dialog.isVisible()).toBe(false);
    await visit.page.locator(trigger).click();
    expect(await dialog.isVisible()).toBe(true);
  });

  test.each(Object.keys(dismissals))("closes with the %s", async (control) => {
    visit = await browserSite.open("/", { isOlderBrowser });
    const dialog = visit.page.locator("#signup");
    await visit.page.locator(".signup-button").click();
    await dialog.locator("p").click();
    expect(await dialog.isVisible()).toBe(true);
    await dismissals[control](visit.page);
    expect(await dialog.isVisible()).toBe(false);
  });
});

test("opens from the keyboard", async () => {
  visit = await browserSite.open("/");
  await visit.page.locator(".signup-button").focus();
  await visit.page.keyboard.press("Enter");
  expect(await visit.page.locator("#signup").isVisible()).toBe(true);
});
