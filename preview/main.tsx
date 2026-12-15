import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { EllipsisVertical } from "lucide-react";
import { AlertDialog } from "../src/components/alert-dialog";
import { Avatar } from "../src/components/avatar";
import { Badge } from "../src/components/badge";
import { Card } from "../src/components/card";
import { Button } from "../src/components/button";
import { Checkbox } from "../src/components/checkbox";
import { Combobox } from "../src/components/combobox";
import { Dialog } from "../src/components/dialog";
import { Drawer } from "../src/components/drawer";
import { Field } from "../src/components/field";
import { AppPage } from "./app";
import { Kbd } from "../src/components/kbd";
import { Menu } from "../src/components/menu";
import { Radio } from "../src/components/radio";
import { Select } from "../src/components/select";
import { Switch } from "../src/components/switch";
import { Tabs } from "../src/components/tabs";
import { Tooltip } from "../src/components/tooltip";

// Sample data for the preview only.
const params = new URLSearchParams(location.search);
if (params.get("theme") === "dark") document.documentElement.classList.add("dark");
if (params.get("look") === "greptile") document.documentElement.classList.add("theme-greptile");

type Person = { id: string; name: string; initials: string; detail: string };
const people: Person[] = [
  { id: "1", name: "Ana Rojas", initials: "AR", detail: "Administración · 9 empresas" },
  { id: "2", name: "Matías Soto", initials: "MS", detail: "Contador · 8 empresas" },
  { id: "3", name: "Camila Pérez", initials: "CP", detail: "Contadora · 7 empresas" },
  { id: "4", name: "Diego Fuentes", initials: "DF", detail: "Contador · 3 empresas" },
];
const peopleItems = Combobox.createItems(people, { getValue: (p) => p.id, getLabel: (p) => p.name });
const byId = new Map(people.map((p) => [p.id, p]));

const periods = [
  { value: "2026-11", label: "Noviembre 2026" },
  { value: "2026-10", label: "Octubre 2026" },
  { value: "2026-09", label: "Septiembre 2026" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="border-b border-line pb-2 font-heading text-base font-bold greptile:border-0 greptile:pb-0 greptile:font-medium">{title}</h2>
      {children}
    </section>
  );
}

function App() {
  const [tab, setTab] = useState("summary");
  const [period, setPeriod] = useState<string | null>("2026-11");
  const [owner, setOwner] = useState<string | null>("1");
  const [team, setTeam] = useState<string[]>(["1", "3"]);
  const [mail, setMail] = useState(true);
  const [terms, setTerms] = useState(true);
  const [freq, setFreq] = useState("month");
  const [last, setLast] = useState("Nada todavía");
  const [sort, setSort] = useState("urgency");
  const [drawer, setDrawer] = useState(params.get("open") === "drawer");
  const [confirm, setConfirm] = useState(params.get("open") === "confirm");

  return (
    <Tooltip.Provider>
      <main className="mx-auto flex max-w-3xl flex-col gap-10 p-8">
        <header className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-bold greptile:font-medium">@radar/ui</h1>
          <p className="text-ink-muted">
            Radar Contable sobre Base UI. Look: {params.get("look") === "greptile" ? "Greptile" : "Base UI"}. Datos de ejemplo.
          </p>
        </header>

        <Section title="Cartera">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { name: "Panadería La Espiga SpA", rut: "76.935.758-0", tone: "danger", light: "Urgente", f29: ["danger", "Sin declarar"], open: 4 },
              { name: "Clínica Dental Sonríe SpA", rut: "78.004.551-7", tone: "warning", light: "Atención", f29: ["warning", "Por vencer"], open: 1 },
              { name: "Inversiones Pehuén SpA", rut: "76.551.220-1", tone: "info", light: "Informativo", f29: ["success", "Declarado"], open: 1 },
              { name: "Comercial Los Aromos Ltda.", rut: "77.890.115-4", tone: "success", light: "Al día", f29: ["success", "Declarado"], open: 0 },
            ].map((f) => (
              <Card.Root key={f.rut}>
                <Card.Header>
                  <div className="min-w-0">
                    <Card.Title>{f.name}</Card.Title>
                    <Card.Description>{f.rut}</Card.Description>
                  </div>
                  <Badge tone={f.tone as "danger"}>{f.light}</Badge>
                </Card.Header>
                <Card.Content className="flex items-center justify-between">
                  <span className="text-ink-muted">F29 noviembre</span>
                  <Badge tone={f.f29[0] as "danger"}>{f.f29[1]}</Badge>
                </Card.Content>
                <Card.Content className="flex items-center justify-between pt-0">
                  <span className="text-ink-muted">Hallazgos abiertos</span>
                  <span className="font-medium tabular-nums">{f.open}</span>
                </Card.Content>
              </Card.Root>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Sin revisar</Badge>
          </div>
        </Section>

        <Section title="Tabs">
          <Tabs.Root value={tab} onValueChange={(v) => setTab(String(v))}>
            <Tabs.List aria-label="Secciones de la empresa">
              <Tabs.Tab value="summary">Resumen</Tabs.Tab>
              <Tabs.Tab value="tax">Tributario</Tabs.Tab>
              <Tabs.Tab value="rcv">RCV</Tabs.Tab>
              <Tabs.Tab value="docs">Documentos</Tabs.Tab>
              <Tabs.Tab value="dt" disabled>
                DT
              </Tabs.Tab>
              <Tabs.Indicator />
            </Tabs.List>
            <Tabs.Panels>
              <Tabs.Panel value="summary">4 hallazgos abiertos, 2 urgentes.</Tabs.Panel>
              <Tabs.Panel value="tax">F29 de noviembre sin declarar.</Tabs.Panel>
              <Tabs.Panel value="rcv">128 compras y 342 ventas en noviembre.</Tabs.Panel>
              <Tabs.Panel value="docs">12 documentos del robot.</Tabs.Panel>
              <Tabs.Panel value="dt">Sin lectura de la DT.</Tabs.Panel>
            </Tabs.Panels>
          </Tabs.Root>
        </Section>

        <Section title="Select y Combobox">
          <div className="grid gap-6 sm:grid-cols-2">
            <Select.Root items={periods} value={period} onValueChange={setPeriod}>
              <div className="flex flex-col items-start gap-1">
                <Select.Label>Periodo</Select.Label>
                <Select.Trigger data-testid="period">
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
              </div>
              <Select.Popup>
                {periods.map((p) => (
                  <Select.Item key={p.value} value={p.value}>
                    {p.label}
                  </Select.Item>
                ))}
                <Select.Item value="2026-08" disabled>
                  Agosto 2026 (sin lectura)
                </Select.Item>
              </Select.Popup>
            </Select.Root>

            <Select.Root defaultValue="all" items={{ all: "Todos", f29: "F29", prev: "Cotizaciones", f22: "Renta (F22)", dj: "Declaraciones juradas" }}>
              <div className="flex flex-col items-start gap-1">
                <Select.Label>Tipo de vencimiento</Select.Label>
                <Select.Trigger>
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
              </div>
              <Select.Popup>
                <Select.Item value="all">Todos</Select.Item>
                <Select.Separator />
                <Select.Group>
                  <Select.GroupLabel>Mensuales</Select.GroupLabel>
                  <Select.Item value="f29">F29</Select.Item>
                  <Select.Item value="prev">Cotizaciones</Select.Item>
                </Select.Group>
                <Select.Group>
                  <Select.GroupLabel>Anuales</Select.GroupLabel>
                  <Select.Item value="f22">Renta (F22)</Select.Item>
                  <Select.Item value="dj">Declaraciones juradas</Select.Item>
                </Select.Group>
              </Select.Popup>
            </Select.Root>

            <Combobox.Root items={peopleItems} value={owner} onValueChange={(v: string | null) => setOwner(v)}>
              <div className="flex flex-col gap-1">
                <Combobox.Label htmlFor="owner">Responsable</Combobox.Label>
                <Combobox.InputGroup>
                  <Combobox.Input id="owner" placeholder="Buscar persona" />
                  <Combobox.Actions />
                </Combobox.InputGroup>
              </div>
              <Combobox.Popup>
                <Combobox.Empty>Nadie con ese nombre.</Combobox.Empty>
                <Combobox.List>
                  {(p: Person) => (
                    <Combobox.Item key={p.id} value={p.id}>
                      <div className="font-medium">{p.name}</div>
                      <div className="mt-0.5 text-xs opacity-70">{p.detail}</div>
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>

            <Combobox.Root items={peopleItems} multiple value={team} onValueChange={(v: string[]) => setTeam(v)}>
              <div className="flex flex-col gap-1">
                <Combobox.Label htmlFor="team">Equipo</Combobox.Label>
                <Combobox.InputGroup>
                  <Combobox.Chips>
                    <Combobox.Value>
                      {(ids: string[]) =>
                        ids.map((id) => (
                          <Combobox.Chip key={id} removeLabel={`Quitar a ${byId.get(id)?.name}`}>
                            {byId.get(id)?.name}
                          </Combobox.Chip>
                        ))
                      }
                    </Combobox.Value>
                    <Combobox.Input id="team" placeholder={team.length ? "" : "Agregar persona"} />
                  </Combobox.Chips>
                  <Combobox.Actions />
                </Combobox.InputGroup>
              </div>
              <Combobox.Popup>
                <Combobox.Empty>Nadie con ese nombre.</Combobox.Empty>
                <Combobox.List>
                  {(p: Person) => (
                    <Combobox.Item key={p.id} value={p.id}>
                      {p.name}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Root>
          </div>
        </Section>

        <Section title="Field">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field.Root>
              <Field.Label>Correo</Field.Label>
              <Field.Control type="email" placeholder="persona@oficina.cl" />
              <Field.Description>Le llega la invitación ahí.</Field.Description>
            </Field.Root>
            <Field.Root invalid>
              <Field.Label>RUT</Field.Label>
              <Field.Control defaultValue="76.123.456-1" />
              <Field.Error match>El dígito verificador no calza.</Field.Error>
            </Field.Root>
            <Field.Root disabled>
              <Field.Label>Oficina</Field.Label>
              <Field.Control defaultValue="Oficina Demo" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Nota para el cliente</Field.Label>
              <Field.Control render={<textarea />} placeholder="Opcional" />
            </Field.Root>
          </div>
        </Section>

        <Section title="Switch, Checkbox y Radio">
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2">
              <Switch.Root checked={mail} onCheckedChange={setMail}>
                <Switch.Thumb />
              </Switch.Root>
              Correo de la oficina
            </label>
            <label className="flex items-center gap-2 text-ink-disabled">
              <Switch.Root disabled>
                <Switch.Thumb />
              </Switch.Root>
              Conector de Claude
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2">
              <Checkbox.Root checked={terms} onCheckedChange={setTerms}>
                <Checkbox.Indicator />
              </Checkbox.Root>
              Acepto los términos
            </label>
            <label className="flex items-center gap-2">
              <Checkbox.Root indeterminate>
                <Checkbox.Indicator />
              </Checkbox.Root>
              Todas las empresas
            </label>
            <label className="flex items-center gap-2 text-ink-disabled">
              <Checkbox.Root disabled>
                <Checkbox.Indicator />
              </Checkbox.Root>
              Sin permiso
            </label>
          </div>
          <div className="flex flex-col gap-1">
            <div id="freq" className="font-bold">
              Frecuencia del informe
            </div>
            <Radio.Group aria-labelledby="freq" value={freq} onValueChange={(v) => setFreq(String(v))}>
              {[
                ["month", "Mensual"],
                ["quarter", "Trimestral"],
              ].map(([v, l]) => (
                <label key={v} className="flex items-center gap-2">
                  <Radio.Root value={v}>
                    <Radio.Indicator />
                  </Radio.Root>
                  {l}
                </label>
              ))}
            </Radio.Group>
          </div>
        </Section>

        <Section title="Botones, menú, tooltip y avatar">
          <div className="flex flex-wrap items-center gap-3">
            <Menu.Root>
              <Menu.Trigger render={<Button size="icon" aria-label="Más acciones para Panadería La Espiga" />}>
                <EllipsisVertical aria-hidden className="size-4" />
              </Menu.Trigger>
              <Menu.Popup align="start">
                <Menu.Group>
                  <Menu.GroupLabel>Panadería La Espiga SpA</Menu.GroupLabel>
                  <Menu.Item onClick={() => setLast("Editar")}>
                    Editar empresa <Kbd className="ml-auto">E</Kbd>
                  </Menu.Item>
                  <Menu.Item onClick={() => setLast("Exportar")}>Exportar a Excel</Menu.Item>
                  <Menu.Item disabled>Pausar robot</Menu.Item>
                </Menu.Group>
                <Menu.Separator />
                <Menu.Item data-danger onClick={() => setConfirm(true)}>
                  Eliminar empresa
                </Menu.Item>
              </Menu.Popup>
            </Menu.Root>
            <Menu.Root>
              <Menu.Trigger>Ordenar</Menu.Trigger>
              <Menu.Popup align="start">
                <Menu.RadioGroup value={sort} onValueChange={(v) => setSort(String(v))}>
                  <Menu.RadioItem value="urgency">Por urgencia</Menu.RadioItem>
                  <Menu.RadioItem value="name">Por nombre</Menu.RadioItem>
                </Menu.RadioGroup>
              </Menu.Popup>
            </Menu.Root>
            <Tooltip.Root>
              <Tooltip.Trigger render={<Button variant="ghost" />}>Buscar</Tooltip.Trigger>
              <Tooltip.Popup>Atajo: Ctrl + K para buscar desde cualquier parte</Tooltip.Popup>
            </Tooltip.Root>
            <Button variant="primary" onClick={() => setDrawer(true)}>
              Invitar persona
            </Button>
            <Dialog.Root>
              <Dialog.Trigger>Ver plazos</Dialog.Trigger>
              <Dialog.Popup size="sm">
                <Dialog.Header>
                  <Dialog.Title>Vencimientos de la semana</Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                  <Dialog.Description>F29 de noviembre el lunes 21/12: 18 empresas, 3 sin declarar.</Dialog.Description>
                </Dialog.Body>
                <Dialog.Footer>
                  <Dialog.Close render={<Button />}>Cerrar</Dialog.Close>
                </Dialog.Footer>
              </Dialog.Popup>
            </Dialog.Root>
            <div className="flex -space-x-px">
              {people.slice(0, 3).map((p) => (
                <Avatar.Root key={p.id} title={p.name}>
                  <Avatar.Fallback>{p.initials}</Avatar.Fallback>
                </Avatar.Root>
              ))}
            </div>
          </div>
          <p className="text-ink-muted" data-testid="last">
            Última acción: {last} · orden: {sort}
          </p>
        </Section>

        <Drawer.Root open={drawer} onOpenChange={setDrawer}>
          <Drawer.Popup>
            <Drawer.Header>
              <Drawer.Title>Invitar persona</Drawer.Title>
              <Drawer.Description>Le llega un enlace que vence en 48 horas.</Drawer.Description>
            </Drawer.Header>
            <Drawer.Content>
              <Select.Root defaultValue="accountant" items={{ admin: "Administración", accountant: "Contador/a" }}>
                <div className="flex flex-col items-start gap-1">
                  <Select.Label>Rol</Select.Label>
                  <Select.Trigger className="w-full">
                    <Select.Value />
                    <Select.Icon />
                  </Select.Trigger>
                </div>
                <Select.Popup>
                  <Select.Item value="admin">Administración</Select.Item>
                  <Select.Item value="accountant">Contador/a</Select.Item>
                </Select.Popup>
              </Select.Root>
              <dl className="grid grid-cols-[1fr_auto] gap-y-1 border border-line p-3">
                <dt className="text-ink-muted">Empresas a cargo</dt>
                <dd className="text-right font-medium">0</dd>
                <dt className="text-ink-muted">Invitaciones abiertas</dt>
                <dd className="text-right font-medium">2</dd>
              </dl>
            </Drawer.Content>
            <Drawer.Footer>
              <Drawer.Close render={<Button />}>Cancelar</Drawer.Close>
              <Button variant="primary" onClick={() => setDrawer(false)}>
                Enviar invitación
              </Button>
            </Drawer.Footer>
          </Drawer.Popup>
        </Drawer.Root>

        <AlertDialog.Root open={confirm} onOpenChange={setConfirm}>
          <AlertDialog.Popup>
            <AlertDialog.Title>¿Eliminar Panadería La Espiga SpA?</AlertDialog.Title>
            <AlertDialog.Description>Se borran sus hallazgos y documentos del robot. No se puede deshacer.</AlertDialog.Description>
            <AlertDialog.Actions>
              <AlertDialog.Close render={<Button />}>Cancelar</AlertDialog.Close>
              <Button
                variant="danger"
                onClick={() => {
                  setLast("Eliminar");
                  setConfirm(false);
                }}
              >
                Eliminar empresa
              </Button>
            </AlertDialog.Actions>
          </AlertDialog.Popup>
        </AlertDialog.Root>
      </main>
    </Tooltip.Provider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {params.get("page") === "app" ? <AppPage /> : <App />}
  </StrictMode>,
);
