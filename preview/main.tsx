import { StrictMode, useState, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Building2, Download, FileText, Pencil, Receipt, Trash2, UserPlus, Users } from "lucide-react";
import { Button } from "../src/components/button";
import { ConfirmDialog } from "../src/components/confirm-dialog";
import { Drawer, DrawerSummary } from "../src/components/drawer";
import { Kbd } from "../src/components/kbd";
import { Menu, MenuItem, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator } from "../src/components/menu";
import { Tooltip } from "../src/components/tooltip";
import { Checkbox, ChoiceGroup, Radio } from "../src/components/checkbox";
import { Combobox, type ComboboxOption } from "../src/components/combobox";
import { Select } from "../src/components/select";
import { Switch } from "../src/components/switch";
import { TabPanel, Tabs } from "../src/components/tabs";

// Sample data for the preview only.
const params = new URLSearchParams(location.search);
if (params.get("theme") === "dark") document.documentElement.classList.add("dark");

const people: ComboboxOption[] = [
  { value: "1", label: "Ana Rojas", description: "Administración · 9 empresas", person: { id: 1 } },
  { value: "2", label: "Matías Soto", description: "Contador · 8 empresas", person: { id: 2 } },
  { value: "3", label: "Camila Pérez", description: "Contadora · 7 empresas", person: { id: 3 } },
  { value: "4", label: "Diego Fuentes", description: "Invitación pendiente", person: { id: 4 }, disabled: true },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-6">
      <h2 className="text-heading text-ink">{title}</h2>
      {children}
    </section>
  );
}

function Label({ htmlFor, id, children }: { htmlFor?: string; id?: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} id={id} className="text-label text-ink">
      {children}
    </label>
  );
}

function App() {
  const [tab, setTab] = useState("summary");
  const [filter, setFilter] = useState("all");
  const [period, setPeriod] = useState("2026-11");
  const [owner, setOwner] = useState<string | null>("1");
  const [team, setTeam] = useState<string[]>(["1", "3"]);
  const [mail, setMail] = useState(true);
  const [robot, setRobot] = useState(false);
  const [terms, setTerms] = useState(true);
  const [all, setAll] = useState(false);
  const [last, setLast] = useState("Nada todavía");
  const [sort, setSort] = useState("urgency");
  const [drawer, setDrawer] = useState(params.get("open") === "drawer");
  const [confirm, setConfirm] = useState(params.get("open") === "confirm");

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 p-8">
      <header>
        <h1 className="text-title text-ink">@radar/ui</h1>
        <p className="text-body text-ink-muted">Componentes de Radar Contable sobre Base UI. Datos de ejemplo.</p>
      </header>

      <Section title="Tabs">
        <Tabs
          id="firm"
          label="Secciones de la empresa"
          variant="underline"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: "summary", label: "Resumen", icon: Building2 },
            { id: "tax", label: "Tributario", icon: Receipt, count: 3 },
            { id: "docs", label: "Documentos", icon: FileText, count: 12 },
            { id: "people", label: "Personas", icon: Users, modified: true },
            { id: "dt", label: "DT", disabled: true },
          ]}
        />
        <TabPanel tabsId="firm" value={tab} className="text-body text-ink-muted">
          Panel: {tab}
        </TabPanel>
        <Tabs
          label="Filtro de cartera"
          value={filter}
          onChange={setFilter}
          tabs={[
            { id: "all", label: "Todas", count: 24 },
            { id: "urgent", label: "Urgentes", count: 2 },
            { id: "unassigned", label: "Sin asignar", count: 1 },
          ]}
        />
      </Section>

      <Section title="Select y Combobox">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="period">Periodo</Label>
            <Select id="period" value={period} onChange={(e) => setPeriod(e.target.value)} data-testid="period">
              <option value="2026-11">Noviembre 2026</option>
              <option value="2026-10">Octubre 2026</option>
              <option value="2026-09">Septiembre 2026</option>
              <option value="2026-08" disabled>
                Agosto 2026 (sin lectura)
              </option>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="kind">Tipo de vencimiento</Label>
            <Select id="kind" defaultValue="" className="w-52">
              <option value="">Todos</option>
              <optgroup label="Mensuales">
                <option value="f29">F29</option>
                <option value="prev">Cotizaciones</option>
              </optgroup>
              <optgroup label="Anuales">
                <option value="f22">Renta (F22)</option>
                <option value="dj">Declaraciones juradas</option>
              </optgroup>
            </Select>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label id="owner-label">Responsable</Label>
            <Combobox aria-labelledby="owner-label" options={people} value={owner} onValueChange={setOwner} placeholder="Elegir persona" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label id="team-label">Equipo (hasta 3)</Label>
            <Combobox aria-labelledby="team-label" multiple max={3} options={people} value={team} onValueChange={setTeam} />
          </div>
        </div>
      </Section>

      <Section title="Switch, Checkbox y Radio">
        <div className="flex flex-col gap-3">
          <Switch label="Correo de la oficina" checked={mail} onCheckedChange={setMail} />
          <Switch aria-label="Robot diario" checked={robot} onCheckedChange={setRobot} stateText={null} />
          <Switch label="Conector de Claude" checked={false} disabled />
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          <Checkbox label="Acepto los términos" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
          <Checkbox label="Todas las empresas" indeterminate={!all} checked={all} onCheckedChange={setAll} />
          <Checkbox label="Sin permiso" disabled />
          <Checkbox card label="Avisar al responsable" description="Cada hallazgo urgente le llega por correo." defaultChecked />
        </div>
        <ChoiceGroup legend="Frecuencia del informe">
          <Radio name="freq" value="month" label="Mensual" defaultChecked />
          <Radio name="freq" value="quarter" label="Trimestral" />
        </ChoiceGroup>
      </Section>
      <Section title="Menú, Tooltip, Drawer y ConfirmDialog">
        <div className="flex flex-wrap items-center gap-3">
          <Menu label="Más acciones para Panadería La Espiga">
            <MenuLabel>Panadería La Espiga SpA</MenuLabel>
            <MenuItem icon={Pencil} shortcut={<Kbd>E</Kbd>} onSelect={() => setLast("Editar")}>
              Editar empresa
            </MenuItem>
            <MenuItem icon={Download} description="Con los filtros de la vista" onSelect={() => setLast("Exportar")}>
              Exportar a Excel
            </MenuItem>
            <MenuItem disabled>Pausar robot</MenuItem>
            <MenuSeparator />
            <MenuItem icon={Trash2} danger onSelect={() => setConfirm(true)}>
              Eliminar empresa
            </MenuItem>
          </Menu>
          <Menu trigger={<Button variant="secondary">Ordenar</Button>} align="start">
            <MenuRadioGroup value={sort} onValueChange={setSort}>
              <MenuRadioItem value="urgency">Por urgencia</MenuRadioItem>
              <MenuRadioItem value="name">Por nombre</MenuRadioItem>
            </MenuRadioGroup>
          </Menu>
          <Tooltip content="Atajo: Ctrl + K para buscar desde cualquier parte">
            <Button variant="ghost">Buscar</Button>
          </Tooltip>
          <Button onClick={() => setDrawer(true)}>Invitar persona</Button>
          <span className="text-caption text-ink-muted" data-testid="last">
            Última acción: {last} · orden: {sort}
          </span>
        </div>
      </Section>
      <Drawer
        open={drawer}
        onOpenChange={setDrawer}
        title="Invitar persona"
        description="Le llega un enlace que vence en 48 horas."
        icon={<UserPlus />}
        progress={{ step: 1, total: 2 }}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDrawer(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setDrawer(false)}>Enviar invitación</Button>
          </>
        }
      >
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="invite-role">Rol</Label>
          <Select id="invite-role" defaultValue="accountant">
            <option value="admin">Administración</option>
            <option value="accountant">Contador/a</option>
          </Select>
        </div>
        <DrawerSummary rows={[{ label: "Empresas a cargo", value: "0" }, { label: "Invitaciones abiertas", value: "2" }]} />
      </Drawer>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="¿Eliminar Panadería La Espiga SpA?"
        description="Se borran sus hallazgos y documentos del robot. No se puede deshacer."
        confirmLabel="Eliminar empresa"
        onConfirm={() => setLast("Eliminar")}
      />
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
