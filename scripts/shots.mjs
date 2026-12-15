// Screenshots the preview in light and dark with each popup open, and checks keyboard and ARIA.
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
const ready = (page) => page.waitForSelector("text=@radar/ui");

async function clipAround(page, locator, file) {
  const box = await locator.boundingBox();
  await page.screenshot({ path: file, clip: { x: 0, y: Math.max(0, box.y - 80), width: 900, height: 440 } });
}

// Warm-up: Vite optimizes dependencies on the first load and may reload once.
{
  const warm = await browser.newPage();
  await warm.goto(base);
  await warm.waitForTimeout(3000);
  await warm.close();
}

for (const [look, theme] of [["base", "light"], ["base", "dark"], ["greptile", "light"], ["greptile", "dark"]]) {
  const q = `theme=${theme}&look=${look}`;
  const tag = `${look}-${theme}`;
  const page = await browser.newPage({ viewport: { width: 900, height: 1500 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(`${base}?${q}`);
  await ready(page);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${out}/all-${tag}.png`, fullPage: true });

  const period = page.getByTestId("period");
  await period.click();
  await page.waitForTimeout(250);
  await clipAround(page, period, `${out}/select-open-${tag}.png`);
  await page.keyboard.press("Escape");

  const team = page.locator("#team");
  await team.click();
  await page.keyboard.type("cam");
  await page.waitForTimeout(250);
  await clipAround(page, team, `${out}/combobox-open-${tag}.png`);
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");

  const more = page.getByRole("button", { name: "Más acciones para Panadería La Espiga" });
  await more.click();
  await page.waitForTimeout(250);
  await clipAround(page, more, `${out}/menu-open-${tag}.png`);
  await page.keyboard.press("Escape");

  for (const which of ["drawer", "confirm"]) {
    const p2 = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 });
    p2.on("pageerror", (e) => errors.push(String(e)));
    await p2.goto(`${base}?${q}&open=${which}`);
    await p2.waitForTimeout(700);
    await p2.screenshot({ path: `${out}/${which}-${tag}.png` });
    await p2.close();
  }
  // The app shell: sidebar, table and the add-company modal.
  for (const [file, query, viewport] of [
    ["app", "", { width: 1440, height: 900 }],
    ["modal-add", "&open=add", { width: 1440, height: 900 }],
    ["app-collapsed", "&collapsed=1", { width: 1440, height: 900 }],
  ]) {
    const p2 = await browser.newPage({ viewport, deviceScaleFactor: 1.5 });
    p2.on("pageerror", (e) => errors.push(String(e)));
    p2.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await p2.goto(`${base}?page=app&${q}${query}`);
    await p2.locator("nav[aria-label=\"Menú principal\"]").waitFor();
    await p2.waitForTimeout(600);
    await p2.screenshot({ path: `${out}/${file}-${tag}.png` });
    await p2.close();
  }
  const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  phone.on("pageerror", (e) => errors.push(String(e)));
  await phone.goto(`${base}?page=app&${q}`);
  await phone.getByRole("button", { name: "Abrir menú" }).click();
  await phone.waitForTimeout(500);
  await phone.screenshot({ path: `${out}/app-phone-${tag}.png` });
  await phone.close();

  check(errors.length === 0, `${tag}: no console errors ${errors.join(" | ")}`);
  await page.close();
}

// Behavior is the same in both looks; check it in Greptile's, the one with more overrides.
const page = await browser.newPage();
await page.goto(`${base}?look=greptile`);
await ready(page);
const panel = () => page.locator('[role="tabpanel"]:not([hidden])').innerText();

// Tabs: arrows move focus, Enter opens; a disabled tab is reachable but never opens.
await page.getByRole("tab", { name: "Resumen" }).focus();
await page.keyboard.press("ArrowRight");
await page.keyboard.press("Enter");
check((await panel()).includes("F29 de noviembre"), "tabs: ArrowRight + Enter opens the next tab");
await page.keyboard.press("End");
check((await page.getByRole("tab", { name: "DT" }).getAttribute("aria-disabled")) === "true", "tabs: disabled tab is announced as disabled");
await page.keyboard.press("Enter");
check((await panel()).includes("F29 de noviembre"), "tabs: a disabled tab doesn't open");
check((await page.getByRole("tab", { name: "Tributario" }).getAttribute("aria-controls")) !== null, "tabs: each tab controls its panel");

// Select: named by its label, picks with the pointer and the keyboard.
const period = page.getByRole("combobox", { name: "Periodo" });
check((await period.count()) === 1, "select: Select.Label names the trigger");
await period.click();
await page.getByRole("option", { name: "Octubre 2026" }).click();
await page.waitForTimeout(300);
check((await period.innerText()).includes("Octubre 2026"), "select: clicking an option sets the value");
check((await page.getByRole("option", { name: /Agosto/ }).count()) === 0, "select: closes after picking");
await period.focus();
await page.keyboard.press("ArrowDown");
await page.waitForTimeout(150);
check((await page.getByRole("option", { name: /Agosto/ }).getAttribute("aria-disabled")) === "true", "select: disabled option is announced");
await page.keyboard.press("Escape");

// Switch, checkbox, radio.
const sw = page.getByRole("switch", { name: "Correo de la oficina" });
await sw.click();
check((await sw.getAttribute("aria-checked")) === "false", "switch: click toggles; named by its label");
const cb = page.getByRole("checkbox", { name: "Acepto los términos" });
await page.getByText("Acepto los términos").click();
check((await cb.getAttribute("aria-checked")) === "false", "checkbox: clicking the label toggles");
check((await page.getByRole("checkbox", { name: "Todas las empresas" }).getAttribute("aria-checked")) === "mixed", "checkbox: indeterminate is mixed");
await page.getByRole("radio", { name: "Trimestral" }).focus();
await page.keyboard.press("ArrowUp");
check((await page.getByRole("radio", { name: "Mensual" }).getAttribute("aria-checked")) === "true", "radio: arrows move the choice");
check((await page.getByRole("radiogroup", { name: "Frecuencia del informe" }).count()) === 1, "radio: group named by its heading");

// Combobox: type to filter, Enter picks; chips remove.
const owner = page.locator("#owner");
await owner.fill("");
await owner.type("mat");
await page.keyboard.press("ArrowDown");
await page.keyboard.press("Enter");
check((await owner.inputValue()) === "Matías Soto", "combobox: type + Enter picks");
await page.getByRole("button", { name: "Quitar a Ana Rojas" }).click();
check((await page.getByRole("button", { name: "Quitar a Ana Rojas" }).count()) === 0, "combobox: a chip's remove button removes it");

// Menu: keyboard opens on the first item, arrows + Enter run, Escape returns focus.
const more = page.getByRole("button", { name: "Más acciones para Panadería La Espiga" });
await more.focus();
await page.keyboard.press("Enter");
await page.getByRole("menu").waitFor();
check((await page.getByRole("menuitem", { name: "Pausar robot" }).getAttribute("aria-disabled")) === "true", "menu: disabled item is announced");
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

// Tooltip on focus.
await page.getByRole("button", { name: "Buscar" }).focus();
await page.waitForTimeout(700);
check((await page.getByText("Atajo: Ctrl + K").count()) === 1, "tooltip: shows on focus");
await page.keyboard.press("Escape");

// Dialog.
await page.getByRole("button", { name: "Ver plazos" }).click();
check((await page.getByRole("dialog", { name: "Vencimientos de la semana" }).count()) === 1, "dialog: named by its title");
await page.keyboard.press("Escape");
await page.waitForTimeout(300);

// Drawer: named, focus inside, Escape closes and returns focus.
const invite = page.getByRole("button", { name: "Invitar persona" });
await invite.click();
const drawer = page.getByRole("dialog", { name: "Invitar persona" });
await drawer.waitFor();
await page.waitForTimeout(500);
check(await drawer.evaluate((el) => el.contains(document.activeElement)), "drawer: focus moves inside");
await page.keyboard.press("Escape");
await page.waitForTimeout(600);
check((await page.getByRole("dialog").count()) === 0, "drawer: Escape closes");
check(await invite.evaluate((el) => el === document.activeElement), "drawer: focus returns to the button that opened it");

// AlertDialog from the menu's danger item.
await more.click();
await page.getByRole("menuitem", { name: "Eliminar empresa" }).click();
const alert = page.getByRole("alertdialog", { name: "¿Eliminar Panadería La Espiga SpA?" });
await alert.waitFor();
check((await alert.count()) === 1, "alert dialog: an alertdialog named by its question");
await page.mouse.click(5, 5);
await page.waitForTimeout(300);
check((await alert.count()) === 1, "alert dialog: clicking outside doesn't dismiss it");
await alert.getByRole("button", { name: "Eliminar empresa" }).click();
await page.waitForTimeout(300);
check((await page.getByRole("alertdialog").count()) === 0 && (await page.getByTestId("last").innerText()).includes("Eliminar"), "alert dialog: the verb runs and closes");

// App shell: sidebar, table, modal with a form.
const app = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await app.goto(`${base}?page=app&look=greptile`);
const nav = app.getByRole("navigation", { name: "Menú principal" });
await nav.waitFor();
check((await nav.getByRole("link", { name: "Cartera" }).getAttribute("aria-current")) === "page", "sidebar: the current page is aria-current");
const collapse = app.getByRole("button", { name: "Contraer menú" });
check((await collapse.getAttribute("aria-expanded")) === "true", "sidebar: the trigger says it's expanded");
await collapse.click();
await app.waitForTimeout(250);
check((await app.getByRole("button", { name: "Expandir menú" }).getAttribute("aria-expanded")) === "false", "sidebar: collapses, and the trigger says so");
check((await nav.getByRole("link", { name: "Hallazgos" }).count()) === 1, "sidebar: collapsed links keep their names");
await nav.getByRole("link", { name: "Calendario" }).focus();
await app.keyboard.press("Tab");
await app.waitForTimeout(700);
check((await app.getByRole("tooltip").or(app.locator("[data-side=right]")).filter({ hasText: "Documentos" }).count()) >= 1, "sidebar: a collapsed link shows its name on focus");
await app.getByRole("button", { name: "Expandir menú" }).click();

const table = app.getByRole("table", { name: "Empresas de la cartera" });
const firstRow = () => table.locator("tbody tr").first().innerText();
const byName = table.getByRole("columnheader", { name: "Empresa" });
await byName.getByRole("button").click();
check((await byName.getAttribute("aria-sort")) === "ascending", "table: sorting a column sets aria-sort");
check((await firstRow()).includes("Clínica Dental Sonríe"), "table: rows follow the sort");
await byName.getByRole("button").click();
check((await byName.getAttribute("aria-sort")) === "descending" && (await firstRow()).includes("Viña Valle Lindo"), "table: a second click reverses it");
check((await table.getByRole("columnheader", { name: "Hallazgos" }).getAttribute("aria-sort")) === "none", "table: other sortable columns say none");
await app.getByRole("checkbox", { name: "Seleccionar todas" }).click();
check((await app.getByTestId("selected").innerText()).startsWith("8"), "table: the header checkbox selects every row");
await app.getByRole("checkbox", { name: "Seleccionar Viña Valle Lindo SpA" }).click();
check((await app.getByRole("checkbox", { name: "Seleccionar todas" }).getAttribute("aria-checked")) === "mixed", "table: some rows selected makes the header mixed");
await app.getByRole("textbox", { name: "Buscar empresa" }).fill("zzz");
check((await table.innerText()).includes("Ninguna empresa coincide con «zzz»"), "table: the empty row says why");
await app.getByRole("textbox", { name: "Buscar empresa" }).fill("76.935");
check((await table.locator("tbody tr").count()) === 1, "table: search filters by RUT");
await app.getByRole("textbox", { name: "Buscar empresa" }).fill("");

const add = app.getByRole("button", { name: "Agregar empresa" });
await add.click();
const modal = app.getByRole("dialog", { name: "Agregar empresa" });
await modal.waitFor();
await app.waitForTimeout(300);
check(await app.getByRole("textbox", { name: "RUT" }).evaluate((el) => el === document.activeElement), "modal: opens on its first field");
check((await modal.getAttribute("aria-describedby")) !== null, "modal: described by its description");
await modal.getByRole("button", { name: "Agregar empresa" }).click();
await app.waitForTimeout(200);
check((await modal.getByText("Escribe el RUT de la empresa.").count()) === 1, "modal: submitting empty shows the field's error");
check((await app.getByRole("textbox", { name: "RUT" }).getAttribute("aria-invalid")) === "true", "modal: the field is aria-invalid");
await app.getByRole("textbox", { name: "RUT" }).fill("76.123.456-0");
await app.getByLabel("Clave Tributaria").fill("x");
await modal.getByRole("button", { name: "Agregar empresa" }).click();
await app.waitForTimeout(400);
check((await app.getByRole("dialog").count()) === 0 && (await app.getByTestId("added").innerText()).includes("76.123.456-0"), "modal: a valid form submits and closes");
await add.click();
await modal.waitFor();
await app.keyboard.press("Escape");
await app.waitForTimeout(400);
check((await app.getByRole("dialog").count()) === 0 && (await add.evaluate((el) => el === document.activeElement)), "modal: Escape closes and returns focus");

await app.setViewportSize({ width: 390, height: 844 });
await app.waitForTimeout(300);
await app.getByRole("button", { name: "Abrir menú" }).click();
const sheet = app.getByRole("dialog", { name: "Menú principal" });
await sheet.waitFor();
check((await sheet.getByRole("link", { name: "Cartera" }).count()) === 1, "sidebar: on a phone it opens as a sheet");
await sheet.getByRole("link", { name: "Bitácora" }).click();
await app.waitForTimeout(400);
check((await app.getByRole("dialog").count()) === 0, "sidebar: picking a link closes the sheet");

await browser.close();
await server.close();
if (failures.length) {
  console.error(`\n${failures.length} failed`);
  process.exit(1);
}
