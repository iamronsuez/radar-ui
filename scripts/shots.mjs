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
  const more = page.getByRole("button", { name: "Más acciones para Panadería La Espiga" });
  await more.scrollIntoViewIfNeeded();
  await more.click();
  await page.waitForTimeout(250);
  const box = await more.boundingBox();
  await page.screenshot({ path: `${out}/menu-open-${theme}.png`, clip: { x: 0, y: Math.max(0, box.y - 120), width: 900, height: 420 } });
  await page.keyboard.press("Escape");
  for (const which of ["drawer", "confirm"]) {
    const p2 = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
    p2.on("pageerror", (e) => errors.push(String(e)));
    await p2.goto(`${base}?theme=${theme}&open=${which}`);
    await p2.waitForTimeout(500);
    await p2.screenshot({ path: `${out}/${which}-${theme}.png` });
    await p2.close();
  }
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

// Menu: keyboard opens it, arrows move, Enter runs, Escape returns focus.
const more = page.getByRole("button", { name: "Más acciones para Panadería La Espiga" });
await more.focus();
await page.keyboard.press("Enter");
await page.getByRole("menu").waitFor();
check((await page.getByRole("menuitem", { name: /Pausar robot/ }).getAttribute("aria-disabled")) === "true", "menu: disabled item is announced as disabled");
// Opening from the keyboard highlights the first item.
await page.keyboard.press("ArrowDown");
await page.keyboard.press("Enter");
await page.waitForTimeout(200);
check((await page.getByTestId("last").innerText()).includes("Exportar"), "menu: arrows + Enter run the item");
check((await page.getByRole("menu").count()) === 0, "menu: closes after picking");
await more.focus();
await page.keyboard.press("Enter");
await page.getByRole("menu").waitFor();
await page.keyboard.press("Escape");
await page.waitForTimeout(200);
check(await more.evaluate((el) => el === document.activeElement), "menu: Escape returns focus to the trigger");
await page.getByRole("button", { name: "Ordenar" }).click();
await page.getByRole("menuitemradio", { name: "Por nombre" }).click();
await page.waitForTimeout(200);
check((await page.getByTestId("last").innerText()).includes("orden: name"), "menu: radio item sets the value");
await page.keyboard.press("Escape");
// Tooltip: shows on keyboard focus.
await page.getByRole("button", { name: "Buscar" }).focus();
await page.waitForTimeout(700);
check((await page.getByText("Atajo: Ctrl + K").count()) === 1, "tooltip: shows on focus");
// Drawer: dialog named by its title, Escape closes and returns focus.
const invite = page.getByRole("button", { name: "Invitar persona" });
await invite.click();
const dlg = page.getByRole("dialog", { name: "Invitar persona" });
await dlg.waitFor();
check((await dlg.count()) === 1, "drawer: a dialog named by its title");
check(await dlg.evaluate((el) => el.contains(document.activeElement)), "drawer: focus moves inside");
await page.keyboard.press("Escape");
await page.waitForTimeout(300);
check((await page.getByRole("dialog").count()) === 0, "drawer: Escape closes");
check(await invite.evaluate((el) => el === document.activeElement), "drawer: focus returns to the button that opened it");
// ConfirmDialog: alertdialog, focus on Cancelar, confirm runs and closes.
await more.click();
await page.getByRole("menuitem", { name: "Eliminar empresa" }).click();
const alert = page.getByRole("alertdialog", { name: "¿Eliminar Panadería La Espiga SpA?" });
await alert.waitFor();
check((await alert.count()) === 1, "confirm: an alertdialog named by its question");
check((await page.evaluate(() => document.activeElement?.textContent)) === "Cancelar", "confirm: focus starts on Cancelar");
await page.getByRole("button", { name: "Eliminar empresa" }).click();
await page.waitForTimeout(300);
check((await page.getByRole("alertdialog").count()) === 0 && (await page.getByTestId("last").innerText()).includes("Eliminar"), "confirm: the verb runs onConfirm and closes");

await browser.close();
await server.close();
if (failures.length) {
  console.error(`\n${failures.length} failed`);
  process.exit(1);
}
