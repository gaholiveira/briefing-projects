/**
 * Configure NEXT_PUBLIC_SITE_URL na hospedagem (ex.: https://briefing.seudominio.com)
 * para canonical, Open Graph e imagens sociais corretas.
 */
export const siteTitle = "Briefing E-commerce";

export const siteShortDescription =
  "Roteiro estruturado para definição de escopo em projetos de loja virtual.";

export const siteDescription =
  "Documento vivo com perguntas em negócio, catálogo, pagamentos, logística e prazos. Ideal para Discovery e elaboração de propostas consistentes.";

export function siteUrl(): URL {
  const raw =
    typeof process.env.NEXT_PUBLIC_SITE_URL === "string"
      ? process.env.NEXT_PUBLIC_SITE_URL.trim()
      : "";
  if (raw) {
    try {
      return new URL(raw.endsWith("/") ? raw.slice(0, -1) : raw);
    } catch {
      /* cai para padrão */
    }
  }
  return new URL("http://localhost:3000");
}
