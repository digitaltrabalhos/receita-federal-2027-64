import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { BookOpen, Plus, ExternalLink, Trash2, FolderOpen, ShieldCheck } from "lucide-react";
import { RolePicker, useStudy } from "@/components/study/store";
import { PageHeading } from "@/components/study/layout";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { validDriveUrl, roleSubjects, subjects, metadata } from "@/lib/study-data";
export const Route = createFileRoute("/materiais")({
  validateSearch: z.object({ assunto: z.string().optional(), busca: z.string().optional() }),
  head: () =>
    metadata(
      "Materiais de estudo",
      "Organize suas apostilas por cargo e disciplina com links do Google Drive salvos no navegador.",
    ),
  component: Materials,
});
function Materials() {
  const { state, update, ready } = useStudy();
  const { assunto, busca } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState(false);
  const [remove, setRemove] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [subject, setSubject] = useState(subjects[0]!);
  const [role, setRole] = useState("ambos");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const topics = roleSubjects(state.role);
  const filter = assunto && topics.includes(assunto) ? assunto : "todos";
  const mine = state.materials.filter((m) => m.role === "ambos" || m.role === state.role);
  const list = mine.filter(
    (m) =>
      (filter === "todos" || m.subject === filter) &&
      (!busca || m.title.toLocaleLowerCase().includes(busca.toLocaleLowerCase())),
  );
  function add(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Informe o título da apostila.");
      return;
    }
    if (!validDriveUrl(url.trim())) {
      setError("Use um link https://drive.google.com de arquivo ou pasta.");
      return;
    }
    update((s) => ({
      ...s,
      materials: [
        ...s.materials,
        {
          id: crypto.randomUUID(),
          title: title.trim(),
          url: url.trim(),
          subject,
          role: role === "analista" ? "analista" : role === "auditor" ? "auditor" : "ambos",
        },
      ],
    }));
    setOpen(false);
    setTitle("");
    setUrl("");
    setError("");
    setMessage("Apostila adicionada à sua biblioteca.");
  }
  return (
    <main className="container inner-page">
      <PageHeading
        eyebrow="CONHECIMENTO À MÃO"
        title="Materiais de estudo"
        description="Seu conhecimento, bem organizado. Reúna suas apostilas e acesse tudo pelo Google Drive."
      />
      <RolePicker />
      <div className="library-header">
        <div>
          <h2>Sua biblioteca de apostilas</h2>
          <p>
            {mine.length} {mine.length === 1 ? "material disponível" : "materiais disponíveis"} para
            este cargo
          </p>
        </div>
        <button
          className="button button-gold"
          disabled={!ready}
          onClick={() => {
            setError("");
            setOpen(true);
          }}
        >
          <Plus size={19} />
          Adicionar apostila
        </button>
      </div>
      <div className="filter-panel">
        <div className="filter-field">
          <label htmlFor="search-material">Buscar material</label>
          <input
            id="search-material"
            type="search"
            placeholder="Título da apostila…"
            value={busca ?? ""}
            onChange={(e) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, busca: e.target.value || undefined }),
                replace: true,
              })
            }
          />
        </div>
        <div className="filter-field">
          <label id="material-subject-label">Disciplina</label>
          <Select
            value={filter}
            onValueChange={(v) =>
              navigate({
                to: ".",
                search: (prev) => ({ ...prev, assunto: v === "todos" ? undefined : v }),
              })
            }
          >
            <SelectTrigger aria-labelledby="material-subject-label">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todas as disciplinas</SelectItem>
              {topics.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}
      {list.length ? (
        <div className="materials-grid">
          {list.map((m) => (
            <article className="material-card" key={m.id}>
              <div className="material-icon">
                <BookOpen size={30} />
              </div>
              <span className="subject-badge">{m.subject}</span>
              <h3>{m.title}</h3>
              <p>
                {m.role === "ambos"
                  ? "Ambos os cargos"
                  : m.role === "analista"
                    ? "Analista-Tributário"
                    : "Auditor-Fiscal"}
              </p>
              <div className="material-actions">
                {validDriveUrl(m.url) ? (
                  <a
                    href={m.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-navy"
                  >
                    Abrir no Drive
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="form-error">Link inválido. Remova e cadastre novamente.</span>
                )}
                <button
                  className="icon-button"
                  aria-label={`Excluir ${m.title}`}
                  onClick={() => setRemove(m.id)}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <FolderOpen size={50} />
          <h2>
            {mine.length
              ? "Nenhum material encontrado"
              : "Sua biblioteca começa com a primeira apostila"}
          </h2>
          <p>
            {mine.length
              ? "Experimente outro título ou disciplina."
              : "Adicione um link de arquivo ou pasta do Google Drive e organize por disciplina e cargo."}
          </p>
          {!mine.length && (
            <button className="button button-navy" disabled={!ready} onClick={() => setOpen(true)}>
              <Plus size={18} />
              Adicionar minha primeira apostila
            </button>
          )}
        </div>
      )}
      <div className="drive-notice">
        <ShieldCheck size={22} />
        <div>
          <strong>Seus arquivos continuam no Google Drive.</strong>
          <p>
            Salvamos apenas os links neste navegador. O acesso depende das permissões do arquivo no
            Drive; esta plataforma não altera o compartilhamento.
          </p>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="study-dialog">
          <DialogTitle>Adicionar apostila</DialogTitle>
          <DialogDescription>
            Cole o link do Google Drive. O material será salvo apenas neste navegador.
          </DialogDescription>
          <form onSubmit={add} className="material-form">
            <label htmlFor="material-title">Título da apostila</label>
            <input
              id="material-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={140}
              placeholder="Ex.: Direito Tributário — revisão"
              required
            />
            <label htmlFor="drive-url">Link do Google Drive</label>
            <input
              id="drive-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/…"
              required
            />
            <label id="add-subject-label">Disciplina</label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger aria-labelledby="add-subject-label">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {subjects.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <label id="add-role-label">Cargo</label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger aria-labelledby="add-role-label">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ambos">Ambos os cargos</SelectItem>
                <SelectItem value="analista">Analista-Tributário</SelectItem>
                <SelectItem value="auditor">Auditor-Fiscal</SelectItem>
              </SelectContent>
            </Select>
            {error && (
              <p role="alert" className="form-error">
                {error}
              </p>
            )}
            <button type="submit" className="button button-gold">
              Salvar apostila
              <Plus size={17} />
            </button>
          </form>
        </DialogContent>
      </Dialog>
      <AlertDialog
        open={remove !== null}
        onOpenChange={(v) => {
          if (!v) setRemove(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover esta apostila?</AlertDialogTitle>
            <AlertDialogDescription>
              O link será removido desta biblioteca. O arquivo original no Google Drive não será
              excluído.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                update((s) => ({ ...s, materials: s.materials.filter((m) => m.id !== remove) }));
                setRemove(null);
                setMessage("Apostila removida da biblioteca.");
              }}
            >
              Remover link
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
