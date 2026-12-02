import type { APIRoute } from "astro";
import { llmsTxt } from "@factory/common";
import { site, practice } from "../site.config.ts";
import { i18n } from "../i18n/dictionaries.ts";

/**
 * What AI assistants read about the practice. Factual and informative only
 * (health-advertising rule, plan/BRIEF.md). "Chi sono" is left out while it is
 * empty; add it when Arianna's bio lands.
 */
const t = i18n.useTranslations("it");
const a = practice.address;

export const GET: APIRoute = async () =>
  new Response(
    llmsTxt({
      config: site,
      summary: `${site.name}, fisioterapista OMPT (terapia manuale ortopedica) a Verona. ${t("home.lead")}`,
      notes: [
        `Studio: ${a.streetAddress}, ${a.postalCode} ${a.addressLocality}.`,
        `Telefono: ${practice.phoneDisplay}. Prenotazione del primo consulto via email o telefono.`,
        `Trattamenti: ${["postTrauma", "manual", "functional"].map((k) => t(`home.services.${k}`)).join(", ")}.`,
        `Problemi trattati: mal di schiena, dolori cervicali, recupero dopo un infortunio; disordini muscolo-scheletrici.`,
        `Lingue del sito: italiano, inglese.`,
      ].map((line) => `- ${line}`).join("\n"),
      sections: [
        {
          title: "Pagine",
          links: [
            { title: "Home", path: "/", summary: `${t("home.lead")} ${t("home.intro")}` },
            { title: "Home (English)", path: "/en/", summary: "The same page in English." },
            { title: "Privacy", path: "/privacy/", summary: t("privacy.lead") },
          ],
        },
      ],
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
