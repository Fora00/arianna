/**
 * Everything we need from Arianna, for the preview-only page `/domande/`.
 * Italian only: it is written to her, not to patients.
 *
 * `review` points at a `review.*` note in the dictionaries, the same text the
 * page's `PreviewNote` shows, so a question is written once. `page` is where on
 * the site it shows (a root-relative path). Remove an entry when it is answered
 * AND the placeholder it describes is replaced: `pnpm golive` checks the marks.
 */
export interface Domanda {
  /** A `review.*` key (without the prefix) or literal text. */
  review?: string;
  text?: string;
  page?: string;
}

export const gruppi: { titolo: string; intro?: string; domande: Domanda[] }[] = [
  {
    titolo: "Contatti e dati",
    intro: "Queste sono quelle che mi servono prima di mettere il sito online.",
    domande: [
      { review: "email", page: "/#prenota" },
      { review: "vat", page: "/#prenota" },
      { review: "albo", page: "/#prenota" },
      { review: "hours", page: "/#prenota" },
      { review: "directions", page: "/#prenota" },
      { review: "privacy", page: "/privacy/" },
    ],
  },
  {
    titolo: "Su di te",
    domande: [
      { review: "about", page: "/chi-sono/" },
    ],
  },
  {
    titolo: "Foto e grafica",
    domande: [
      { review: "photo", page: "/" },
      { review: "drawing", page: "/" },
      { text: "Hai un logo o il file del volantino (Canva o simili)? Lo userei per l'icona del sito e per l'anteprima quando si condivide il link." },
    ],
  },
  {
    titolo: "I trattamenti",
    intro: "Vorrei fare una pagina per ogni trattamento, così chi cerca su Google \"fisioterapista mal di schiena Verona\" ti trova. Mi bastano due righe tue anche scritte di fretta, poi le sistemo io e te le faccio vedere. Niente promesse tipo \"guarisci in 3 sedute\" o offerte, per i sanitari non si può.",
    domande: [
      { text: "Riabilitazione post-traumatica: che casi segui di solito e quanto dura più o meno un percorso?" },
      { text: "Terapia manuale: cosa fai in pratica? Per chi va bene e per chi no?" },
      { text: "Rieducazione funzionale: come la imposti? Dai anche esercizi da fare a casa?" },
      { text: "C'è altro che tratti spesso e vuoi nominare? Spalla, ginocchio, sportivi…" },
    ],
  },
  {
    titolo: "Come lavori",
    domande: [
      { text: "Com'è la prima seduta? Quanto dura e cosa deve portarsi il paziente (referti, vestiti comodi…)?" },
      { text: "Serve la prescrizione del medico? Fai fattura detraibile?" },
      { text: "I prezzi li vuoi sul sito o no?" },
      { text: "Quali sono le domande che ti fanno sempre i pazienti? Le metto in una sezione apposta." },
    ],
  },
  {
    titolo: "Per metterlo online",
    domande: [
      { text: "Che dominio ti piacerebbe? Tipo ariannatomelleri.it ?" },
      { text: "Hai già la scheda su Google Maps? Nome, indirizzo e telefono devono essere uguali a quelli del sito." },
      { review: "translation", page: "/en/" },
    ],
  },
];
