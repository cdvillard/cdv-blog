import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const component = readFileSync(
	new URL("../src/components/ThemeScript.astro", import.meta.url),
	"utf8",
);
const script = component.match(/<script is:inline>([\s\S]*?)<\/script>/)[1];

function setup({ stored = null, dark = false, storageBlocked = false } = {}) {
	const documentEvents = {};
	const windowEvents = {};
	const mediaEvents = {};
	const writes = [];
	const root = { dataset: {}, style: {} };
	const select = { id: "theme-preference", value: "system" };
	let mounted = false;
	const media = {
		matches: dark,
		addEventListener: (name, callback) => (mediaEvents[name] = callback),
	};
	const document = {
		documentElement: root,
		getElementById: (id) =>
			mounted && id === select.id ? select : null,
		addEventListener: (name, callback) => (documentEvents[name] = callback),
	};
	const window = {
		matchMedia: () => media,
		get localStorage() {
			if (storageBlocked) throw new Error("Storage unavailable");
			return {
				getItem: () => stored,
				setItem: (key, value) => writes.push([key, value]),
			};
		},
		addEventListener: (name, callback) => (windowEvents[name] = callback),
	};
	runInNewContext(script, { window, document });
	return {
		root,
		select,
		writes,
		mount() {
			mounted = true;
			documentEvents.DOMContentLoaded();
		},
		change(value) {
			select.value = value;
			documentEvents.change({ target: select });
		},
		systemChange(matches) {
			media.matches = matches;
			mediaEvents.change();
		},
		storageChange(key, newValue) {
			windowEvents.storage({ key, newValue });
		},
	};
}

test("defaults to system before the select exists, without persisting a fixed theme", () => {
	const page = setup({ dark: true });
	assert.equal(page.root.dataset.theme, "dark");
	assert.equal(page.root.style.colorScheme, "dark");
	page.mount();
	assert.equal(page.select.value, "system");
	assert.deepEqual(page.writes, []);
	page.systemChange(false);
	assert.equal(page.root.dataset.theme, "light");
});

for (const stored of ["light", "dark", "light-mode", "dark-mode"]) {
	test(`respects saved ${stored} regardless of OS preference`, () => {
		const expected = stored.startsWith("light") ? "light" : "dark";
		const page = setup({ stored, dark: expected === "light" });
		page.mount();
		assert.equal(page.root.dataset.theme, expected);
		assert.equal(page.select.value, expected);
		page.systemChange(false);
		page.systemChange(true);
		assert.equal(page.root.dataset.theme, expected);
	});
}

test("all three choices apply immediately and persist the preference", () => {
	const page = setup();
	page.mount();
	page.change("dark");
	assert.equal(page.root.dataset.theme, "dark");
	page.change("light");
	assert.equal(page.root.dataset.theme, "light");
	page.systemChange(true);
	assert.equal(page.root.dataset.theme, "light");
	page.change("system");
	assert.equal(page.root.dataset.theme, "dark");
	page.systemChange(false);
	assert.equal(page.root.dataset.theme, "light");
	assert.deepEqual(page.writes, [
		["theme", "dark"],
		["theme", "light"],
		["theme", "system"],
	]);
});

test("an explicitly saved system preference continues following the OS", () => {
	const page = setup({ stored: "system" });
	page.mount();
	assert.equal(page.select.value, "system");
	page.systemChange(true);
	assert.equal(page.root.dataset.theme, "dark");
});

test("invalid saved preferences fall back to system", () => {
	const page = setup({ stored: "invalid", dark: true });
	page.mount();
	assert.equal(page.select.value, "system");
	assert.equal(page.root.dataset.theme, "dark");
});

test("unavailable storage does not prevent initialization or switching", () => {
	const page = setup({ storageBlocked: true, dark: true });
	page.mount();
	assert.equal(page.root.dataset.theme, "dark");
	page.change("light");
	assert.equal(page.root.dataset.theme, "light");
	page.change("system");
	page.systemChange(false);
	assert.equal(page.root.dataset.theme, "light");
});

test("preference updates and resets in another tab synchronize the select", () => {
	const page = setup();
	page.mount();
	page.storageChange("theme", "dark");
	assert.equal(page.root.dataset.theme, "dark");
	assert.equal(page.select.value, "dark");
	page.storageChange("unrelated", "light");
	assert.equal(page.root.dataset.theme, "dark");
	page.storageChange("theme", null);
	assert.equal(page.root.dataset.theme, "light");
	assert.equal(page.select.value, "system");
	page.storageChange("theme", "dark");
	page.storageChange(null, null);
	assert.equal(page.select.value, "system");
	assert.equal(page.root.dataset.theme, "light");
});
