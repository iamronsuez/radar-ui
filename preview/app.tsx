import { useMemo, useState } from "react";
import { Form } from "@base-ui/react/form";
import {
  Building2,
  CalendarDays,
  ChevronsUpDown,
  CircleAlert,
  CircleHelp,
  EllipsisVertical,
  FileText,
  History,
  House,
  Mail,
  Search,
  Users,
} from "lucide-react";
import { Avatar } from "../src/components/avatar";
import { Badge } from "../src/components/badge";
import { Button } from "../src/components/button";
import { Checkbox } from "../src/components/checkbox";
import { Dialog } from "../src/components/dialog";
import { Field } from "../src/components/field";
import { Input } from "../src/components/input";
import { Kbd } from "../src/components/kbd";
import { Menu } from "../src/components/menu";
import { Select } from "../src/components/select";
import { Sidebar } from "../src/components/sidebar";
import { Table } from "../src/components/table";

// Sample data for the preview only.
type Light = "urgent" | "attention" | "informative" | "ok";
type Firm = { rut: string; name: string; light: Light; f29: "missing" | "due" | "filed"; owner: string; findings: number; vat: number };
const firms: Firm[] = [
  { rut: "76.935.758-0", name: "Panadería La Espiga SpA", light: "urgent", f29: "missing", owner: "Ana Rojas", findings: 4, vat: 1834200 },
  { rut: "78.004.551-7", name: "Clínica Dental Sonríe SpA", light: "attention", f29: "due", owner: "Matías Soto", findings: 1, vat: 642900 },
  { rut: "76.551.220-1", name: "Inversiones Pehuén SpA", light: "informative", f29: "filed", owner: "Camila Pérez", findings: 1, vat: 0 },
  { rut: "77.890.115-4", name: "Comercial Los Aromos Ltda.", light: "ok", f29: "filed", owner: "Ana Rojas", findings: 0, vat: 2310450 },
  { rut: "76.402.118-9", name: "Transportes Cordillera SpA", light: "urgent", f29: "missing", owner: "Diego Fuentes", findings: 3, vat: 987300 },
  { rut: "77.215.640-2", name: "Ferretería El Roble Ltda.", light: "attention", f29: "due", owner: "Matías Soto", findings: 2, vat: 415780 },
  { rut: "76.118.903-5", name: "Estudio Andes Arquitectos SpA", light: "ok", f29: "filed", owner: "Camila Pérez", findings: 0, vat: 128000 },
  { rut: "78.330.271-K", name: "Viña Valle Lindo SpA", light: "informative", f29: "filed", owner: "Ana Rojas", findings: 1, vat: 3120600 },
];
const lights: Record<Light, { tone: "danger" | "warning" | "info" | "success"; label: string }> = {
  urgent: { tone: "danger", label: "Urgente" },
  attention: { tone: "warning", label: "Atención" },
  informative: { tone: "info", label: "Informativo" },
  ok: { tone: "success", label: "Al día" },
};
const f29s = {
  missing: { tone: "danger", label: "Sin declarar" },
  due: { tone: "warning", label: "Por vencer" },
  filed: { tone: "success", label: "Declarado" },
} as const;
const statusItems = { all: "Todos los estados", urgent: "Urgente", attention: "Atención", informative: "Informativo", ok: "Al día" };
const clp = (n: number) => "$" + n.toLocaleString("es-CL");
const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("");

type SortKey = "name" | "findings" | "vat";

const params = new URLSearchParams(location.search);

export function AppPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<string | null>("all");
  const [sort, setSort] = useState<{ key: SortKey; dir: "ascending" | "descending" }>({ key: "findings", dir: "descending" });
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [adding, setAdding] = useState(params.get("open") === "add");
  const [added, setAdded] = useState<string | null>(null);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = firms.filter((f) => (status === "all" || f.light === status) && (!q || f.name.toLowerCase().includes(q) || f.rut.includes(q)));
    const sign = sort.dir === "ascending" ? 1 : -1;
    return list.sort((a, b) => sign * (sort.key === "name" ? a.name.localeCompare(b.name, "es") : a[sort.key] - b[sort.key]));
  }, [query, status, sort]);

  const sortBy = (key: SortKey) => () =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === "ascending" ? "descending" : "ascending" } : { key, dir: key === "name" ? "ascending" : "descending" }));
  const sortOf = (key: SortKey) => (sort.key === key ? sort.dir : "none");
  const allChecked = rows.length > 0 && rows.every((r) => selected.has(r.rut));
  const someChecked = rows.some((r) => selected.has(r.rut));
  const toggle = (rut: string, on: boolean) =>
    setSelected((s) => {
      const next = new Set(s);
      if (on) next.add(rut);
      else next.delete(rut);
      return next;
    });

  return (
    <Sidebar.Provider defaultCollapsed={params.get("collapsed") === "1"}>
      <Sidebar.Root label="Menú principal">
        <Sidebar.Header>
          <OrgSwitcher />
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group aria-labelledby="nav-radar">
            <Sidebar.GroupLabel id="nav-radar">Radar</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.Item><Sidebar.Link href="#home" icon={<House />}>Inicio</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#firms" icon={<Building2 />} active>Cartera</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#findings" icon={<CircleAlert />} badge={12}>Hallazgos</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#calendar" icon={<CalendarDays />}>Calendario</Sidebar.Link></Sidebar.Item>
            </Sidebar.Menu>
          </Sidebar.Group>
          <Sidebar.Group aria-labelledby="nav-office">
            <Sidebar.GroupLabel id="nav-office">Oficina</Sidebar.GroupLabel>
            <Sidebar.Menu>
              <Sidebar.Item><Sidebar.Link href="#documents" icon={<FileText />}>Documentos</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#audit" icon={<History />}>Bitácora</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#users" icon={<Users />}>Usuarios y roles</Sidebar.Link></Sidebar.Item>
              <Sidebar.Item><Sidebar.Link href="#mail" icon={<Mail />}>Correo</Sidebar.Link></Sidebar.Item>
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Link href="#help" icon={<CircleHelp />}>Ayuda</Sidebar.Link>
          <Sidebar.Link href="#me" icon={<Avatar.Root className="size-5 text-[10px]"><Avatar.Fallback>AR</Avatar.Fallback></Avatar.Root>}>
            Ana Rojas
          </Sidebar.Link>
        </Sidebar.Footer>
      </Sidebar.Root>

      <Sidebar.Inset>
        <header className="sticky top-0 z-10 flex h-12 items-center gap-2 border-b border-line bg-surface px-3">
          <Sidebar.Trigger />
          <span className="text-ink-muted">Oficina Demo</span>
          <span className="text-ink-disabled">/</span>
          <span className="font-medium">Cartera</span>
          <Button variant="ghost" className="ml-auto text-ink-muted">
            <Search aria-hidden className="size-4" /> Buscar <Kbd>Ctrl K</Kbd>
          </Button>
        </header>

        <div className="flex flex-col gap-6 p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="font-heading text-xl font-bold greptile:font-medium">Cartera</h1>
              <p className="text-ink-muted">{firms.length} empresas · {firms.filter((f) => f.light === "urgent").length} urgentes · revisadas hoy a las 05:12</p>
            </div>
            <Dialog.Root open={adding} onOpenChange={setAdding}>
              <Dialog.Trigger render={<Button variant="primary" />}>Agregar empresa</Dialog.Trigger>
              <AddFirmDialog onDone={(name) => { setAdded(name); setAdding(false); }} />
            </Dialog.Root>
          </div>
          {added && <p data-testid="added" className="text-ink-muted">Agregaste {added}. El robot la revisa esta noche.</p>}

          <Table.Root>
            <Table.Toolbar>
              <div className="relative w-64 max-w-full">
                <Search aria-hidden className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 text-ink-muted" />
                <Input aria-label="Buscar empresa" placeholder="Buscar por nombre o RUT" value={query} onValueChange={setQuery} className="pl-8" />
              </div>
              <Select.Root items={statusItems} value={status} onValueChange={setStatus}>
                <Select.Trigger aria-label="Estado" className="min-w-40">
                  <Select.Value />
                  <Select.Icon />
                </Select.Trigger>
                <Select.Popup>
                  {Object.entries(statusItems).map(([v, l]) => (
                    <Select.Item key={v} value={v}>{l}</Select.Item>
                  ))}
                </Select.Popup>
              </Select.Root>
              <div className="ml-auto flex items-center gap-2">
                {selected.size > 0 && <span className="text-ink-muted" data-testid="selected">{selected.size} seleccionadas</span>}
                <Button disabled={selected.size === 0}>Asignar</Button>
                <Button>Exportar a Excel</Button>
              </div>
            </Table.Toolbar>
            <Table.Content aria-label="Empresas de la cartera">
              <Table.Header>
                <Table.Row>
                  <Table.Head className="w-10 pr-0">
                    <Checkbox.Root
                      aria-label="Seleccionar todas"
                      checked={allChecked}
                      indeterminate={someChecked && !allChecked}
                      onCheckedChange={(on) => setSelected(on ? new Set(rows.map((r) => r.rut)) : new Set())}
                    >
                      <Checkbox.Indicator />
                    </Checkbox.Root>
                  </Table.Head>
                  <Table.Head sort={sortOf("name")} onSort={sortBy("name")}>Empresa</Table.Head>
                  <Table.Head>Semáforo</Table.Head>
                  <Table.Head>F29 noviembre</Table.Head>
                  <Table.Head>Responsable</Table.Head>
                  <Table.Head numeric sort={sortOf("findings")} onSort={sortBy("findings")}>Hallazgos</Table.Head>
                  <Table.Head numeric sort={sortOf("vat")} onSort={sortBy("vat")}>IVA a pagar</Table.Head>
                  <Table.Head className="w-12"><span className="sr-only">Acciones</span></Table.Head>
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {rows.length === 0 && <Table.Empty colSpan={8}>Ninguna empresa coincide con «{query}».</Table.Empty>}
                {rows.map((f) => (
                  <Table.Row key={f.rut} selected={selected.has(f.rut)}>
                    <Table.Cell className="pr-0">
                      <Checkbox.Root aria-label={`Seleccionar ${f.name}`} checked={selected.has(f.rut)} onCheckedChange={(on) => toggle(f.rut, on)}>
                        <Checkbox.Indicator />
                      </Checkbox.Root>
                    </Table.Cell>
                    <Table.Cell>
                      <a href={`#firm-${f.rut}`} className="font-medium text-ink no-underline hover:underline">{f.name}</a>
                      <div className="text-xs text-ink-muted tabular-nums">{f.rut}</div>
                    </Table.Cell>
                    <Table.Cell><Badge tone={lights[f.light].tone}>{lights[f.light].label}</Badge></Table.Cell>
                    <Table.Cell><Badge tone={f29s[f.f29].tone}>{f29s[f.f29].label}</Badge></Table.Cell>
                    <Table.Cell>
                      <span className="flex items-center gap-2 whitespace-nowrap">
                        <Avatar.Root className="size-6 text-[10px]"><Avatar.Fallback>{initials(f.owner)}</Avatar.Fallback></Avatar.Root>
                        {f.owner}
                      </span>
                    </Table.Cell>
                    <Table.Cell numeric>{f.findings}</Table.Cell>
                    <Table.Cell numeric>{clp(f.vat)}</Table.Cell>
                    <Table.Cell>
                      <Menu.Root>
                        <Menu.Trigger render={<Button variant="ghost" size="icon" aria-label={`Más acciones para ${f.name}`} />}>
                          <EllipsisVertical aria-hidden className="size-4" />
                        </Menu.Trigger>
                        <Menu.Popup align="end">
                          <Menu.Item>Abrir ficha</Menu.Item>
                          <Menu.Item>Revisar ahora</Menu.Item>
                          <Menu.Separator />
                          <Menu.Item data-danger>Pausar robot</Menu.Item>
                        </Menu.Popup>
                      </Menu.Root>
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
              {rows.length > 0 && (
                <Table.Totals>
                  <Table.Row>
                    <Table.Cell />
                    <Table.Cell colSpan={4}>Total</Table.Cell>
                    <Table.Cell numeric>{rows.reduce((s, f) => s + f.findings, 0)}</Table.Cell>
                    <Table.Cell numeric>{clp(rows.reduce((s, f) => s + f.vat, 0))}</Table.Cell>
                    <Table.Cell />
                  </Table.Row>
                </Table.Totals>
              )}
            </Table.Content>
            <Table.Footer>
              <span data-testid="count">{rows.length === 0 ? "0 empresas" : `1–${rows.length} de ${rows.length} empresas`}</span>
              <div className="flex gap-2">
                <Button disabled>Anterior</Button>
                <Button disabled>Siguiente</Button>
              </div>
            </Table.Footer>
          </Table.Root>
        </div>
      </Sidebar.Inset>
    </Sidebar.Provider>
  );
}

function OrgSwitcher() {
  const [org, setOrg] = useState("demo");
  const name = org === "demo" ? "Oficina Demo" : "Contadores del Sur";
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={`Oficina: ${name}. Cambiar de oficina`}
        className="flex h-8 w-full min-w-0 items-center gap-2 rounded-item px-1 text-left hover:bg-hover"
      >
        <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-item bg-primary text-[10px] font-bold text-on-primary">
          {initials(name)}
        </span>
        <Sidebar.Label className="font-medium">{name}</Sidebar.Label>
        <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-ink-muted group-data-collapsed/sidebar:hidden" />
      </Menu.Trigger>
      <Menu.Popup align="start">
        <Menu.RadioGroup value={org} onValueChange={(v) => setOrg(String(v))}>
          <Menu.GroupLabel>Tus oficinas</Menu.GroupLabel>
          <Menu.RadioItem value="demo">Oficina Demo</Menu.RadioItem>
          <Menu.RadioItem value="sur">Contadores del Sur</Menu.RadioItem>
        </Menu.RadioGroup>
        <Menu.Separator />
        <Menu.Item>
          Cambiar de oficina <Kbd className="ml-auto">Ctrl Shift O</Kbd>
        </Menu.Item>
      </Menu.Popup>
    </Menu.Root>
  );
}

function AddFirmDialog({ onDone }: { onDone: (name: string) => void }) {
  return (
    <Dialog.Popup>
      <Form
        className="flex min-h-0 flex-1 flex-col"
        onFormSubmit={(values) => onDone(String(values.name || values.rut))}
      >
        <Dialog.Header>
          <Dialog.Title>Agregar empresa</Dialog.Title>
          <Dialog.Description>El robot la revisa esta noche y te avisa lo que encuentre.</Dialog.Description>
        </Dialog.Header>
        <Dialog.Body>
          <Field.Root name="rut">
            <Field.Label>RUT</Field.Label>
            <Field.Control required placeholder="76.123.456-0" autoComplete="off" />
            <Field.Error match="valueMissing">Escribe el RUT de la empresa.</Field.Error>
            <Field.Description>Con guion y dígito verificador.</Field.Description>
          </Field.Root>
          <Field.Root name="name">
            <Field.Label>Nombre</Field.Label>
            <Field.Control placeholder="Opcional" />
            <Field.Description>Si lo dejas vacío, el robot trae la razón social del SII.</Field.Description>
          </Field.Root>
          <Field.Root name="secret">
            <Field.Label>Clave Tributaria</Field.Label>
            <Field.Control type="password" required autoComplete="off" />
            <Field.Error match="valueMissing">Escribe la Clave Tributaria.</Field.Error>
            <Field.Description>Va directo a la bóveda; nadie la vuelve a ver.</Field.Description>
          </Field.Root>
          <Select.Root items={{ ana: "Ana Rojas", matias: "Matías Soto", camila: "Camila Pérez" }} defaultValue="ana">
            <div className="flex flex-col items-start gap-1">
              <Select.Label>Responsable</Select.Label>
              <Select.Trigger className="w-full">
                <Select.Value />
                <Select.Icon />
              </Select.Trigger>
            </div>
            <Select.Popup>
              <Select.Item value="ana">Ana Rojas</Select.Item>
              <Select.Item value="matias">Matías Soto</Select.Item>
              <Select.Item value="camila">Camila Pérez</Select.Item>
            </Select.Popup>
          </Select.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Cancelar</Dialog.Close>
          <Button variant="primary" type="submit">
            Agregar empresa
          </Button>
        </Dialog.Footer>
      </Form>
    </Dialog.Popup>
  );
}
