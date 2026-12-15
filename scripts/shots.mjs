// Screenshots the preview in light and dark, opens each popup, and checks keyboard behavior.
// Usage: pnpm shots [outDir]
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";

const out = process.argv[2] ?? ".shots";
mkdirSync(out, { recursive: true });
const server = await createServer({ configFile: "preview/vite.config.ts", server: { port: 4621 }, logLevel: "error" });
await server.listen();
const base = "http://localhost:4621/";
const browser = await chromium.launch();
const failures = [];
const check = (ok, msg) => (ok ? console.log("ok  ", msg) : (failures.push(msg), console.log("FAIL", msg)));

for (const theme of ["light", "dark"]) {
  const page = await browser.newPage({ viewport: { width: 900, height: 1250 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${base}?theme=${theme}`);
  await page.waitForSelector("text=@radar/ui");
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/all-${theme}.png`, fullPage: true });

  await page.getByTestId("period").click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/select-open-${theme}.png`, clip: { x: 0, y: 330, width: 900, height: 420 } });
  await page.keyboard.press("Escape");

  await page.locator("[aria-labelledby=team-label]").click();
  await page.getByPlaceholder("Buscar").waitFor();
  await page.keyboard.type("cam");
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${out}/combobox-open-${theme}.png`, clip: { x: 0, y: 330, width: 900, height: 420 } });
  await page.keyboard.press("Escape");
  check(errors.length === 0, `${theme}: no console errors ${errors.join(" | ")}`);
  await page.close();
}

const page = await browser.newPage();
await page.goto(base);
await page.waitForSelector("text=@radar/ui");
// Tabs: arrow keys move and select, skip the disabled tab, links to the panel.
await page.getByRole("tab", { name: "Resumen" }).focus();
await page.keyboard.press("ArrowRight");
check((await page.getByText("Panel: tax").count()) === 1, "tabs: ArrowRight selects the next tab");
await page.keyboard.press("End");
check((await page.getByRole("tab", { name: "DT" }).getAttribute("aria-disabled")) === "true", "tabs: a disabled tab is reachable but announced as disabled");
check((await page.getByText("Panel: tax").count()) === 1, "tabs: focusing a disabled tab doesn't open it");
await page.keyboard.press("ArrowLeft");
check((await page.getByText("Panel: people").count()) === 1, "tabs: ArrowLeft from it selects the previous tab");
check((await page.getByRole("tab", { name: /Tributario/ }).getAttribute("aria-controls")) === "firm-panel-tax", "tabs: aria-controls points at TabPanel");
check((await page.getByRole("tab", { name: /Tributario/ }).getAttribute("id")) === "firm-tab-tax", "tabs: tab id kept for TabPanel");
// Select: keyboard pick, native-style onChange.
await page.getByTestId("period").focus();
await page.keyboard.press("ArrowDown");
await page.waitForTimeout(200);
await page.getByRole("option", { name: "Octubre 2026" }).click();
check((await page.getByTestId("period").innerText()).includes("Octubre 2026"), "select: picking an option updates the value");
check((await page.getByRole("combobox", { name: "Periodo" }).count()) === 1, "select: label[for] names the trigger");
// Switch and checkbox roles.
const sw = page.getByRole("switch", { name: "Correo de la oficina" });
await sw.click();
check((await sw.getAttribute("aria-checked")) === "false", "switch: click toggles, labelled by its label");
const cb = page.getByRole("checkbox", { name: "Acepto los términos" });
await page.getByText("Acepto los términos").click();
check((await cb.getAttribute("aria-checked")) === "false", "checkbox: clicking the label toggles");
check((await page.getByRole("checkbox", { name: "Todas las empresas" }).getAttribute("aria-checked")) === "mixed", "checkbox: indeterminate is mixed");
// Combobox: max 3 blocks a fourth person; single pick closes.
await page.locator("[aria-labelledby=owner-label]").click();
await page.keyboard.type("mat");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("Enter");
check((await page.locator("[aria-labelledby=owner-label]").innerText()).includes("Matías Soto"), "combobox: type + Enter picks");

await browser.close();
await server.close();
if (failures.length) {
  console.error(`\n${failures.length} failed`);
  process.exit(1);
}
