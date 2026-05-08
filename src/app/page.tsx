import { BriefingForm } from "@/components/briefing-form";
import { siteTitle } from "@/lib/site";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="border-b border-zinc-200/90 bg-white/90 shadow-sm backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:py-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">
              Discovery · E-commerce
            </span>
          </div>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-[2.125rem] sm:leading-[1.15]">
            Roteiro de escopo para projeto de loja virtual
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Utilize este formulário em reuniões de alinhamento ou preenchimento
            assíncrono. Respostas estruturadas reduzem retrabalho em proposta,
            cronograma e especificação técnica.
          </p>
          <ul className="flex max-w-2xl flex-col gap-2 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            <li className="flex gap-2">
              <span className="mt-1.5 inline-block size-1.5 shrink-0 rounded-full bg-sky-500" />
              Os dados permanecem apenas neste navegador até você exportar um
              relatório.
            </li>
          </ul>
        </div>
      </header>

      <BriefingForm />

      <footer className="mt-auto border-t border-zinc-200/80 bg-white/60 py-10 text-center dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <p className="text-xs text-zinc-500 dark:text-zinc-500">
          © {year} {siteTitle}. Uso interno e com clientes sob sua
          responsabilidade quanto ao tratamento de dados exportados.
        </p>
      </footer>
    </>
  );
}
