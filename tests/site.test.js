import { afterAll, beforeAll, expect, test } from "bun:test";
import config from "../hugo.yaml";
import { brokenLinks, buildSite, duplicateIds, readPages } from "./built-site.js";

let site;
let pages;

beforeAll(async () => {
  site = await buildSite();
  pages = await readPages(site.root);
});

afterAll(() => site?.remove());

test("builds without Hugo warnings", () => {
  expect(site.warnings).toEqual([]);
});

test("has no broken internal links", () => {
  expect(brokenLinks(site.root, config.baseURL, pages)).toEqual([]);
});

test("uses each ID once per page", () => {
  expect(duplicateIds(pages)).toEqual([]);
});
