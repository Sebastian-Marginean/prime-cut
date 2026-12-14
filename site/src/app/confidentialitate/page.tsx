import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { fullAddress, site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politica de confidențialitate și cookies",
  description:
    "Cum prelucrează Prime Cut Meat datele cu caracter personal: ce date colectăm, în ce scop, cât le păstrăm și ce drepturi aveți.",
  alternates: { canonical: "/confidentialitate/" },
};

const link = "text-ember underline decoration-ember/40 underline-offset-4 transition-colors hover:decoration-ember";
const ext = { target: "_blank", rel: "noopener noreferrer", className: link };
const list = "list-disc space-y-2 pl-5 marker:text-ember";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-cream/85">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  const mail = (
    <a href={`mailto:${site.email}`} className={link}>
      {site.email}
    </a>
  );
  return (
    <div className="bg-ink/80">
      <div className="mx-auto max-w-3xl px-4 pb-12 pt-28 sm:px-6 md:pt-36">
        <Breadcrumbs items={[{ name: "Politica de confidențialitate", href: "/confidentialitate/" }]} />
        <h1 className="font-display mt-6 text-4xl font-semibold leading-tight md:text-5xl">
          Politica de confidențialitate și cookies
        </h1>
        <p className="mt-4 text-sm text-muted">Ultima actualizare: 14 decembrie 2026</p>
        <p className="mt-8 text-lg leading-relaxed text-cream/85">
          Protecția datelor dumneavoastră este importantă pentru noi. Mai jos găsiți ce informații colectăm, de ce avem
          nevoie de ele și cum le puteți controla, în conformitate cu Regulamentul general privind protecția datelor
          (GDPR).
        </p>

        <Section title="Cine suntem">
          <p>
            Site-ul primecut.ro este administrat de {site.legalName}, cu sediul în {fullAddress}, CUI {site.cui},
            înregistrată la Registrul Comerțului cu numărul {site.regCom}.
          </p>
        </Section>

        <Section title="Ce informații colectăm">
          <p>
            Când ne contactați prin formular, telefon, e-mail sau WhatsApp, primim informațiile pe care ni le oferiți:
            numele, datele de contact și detaliile comenzii. Numărul de telefon este opțional în formular, celelalte
            câmpuri sunt necesare pentru a vă putea răspunde.
          </p>
          <p>
            Site-ul primește automat și informații tehnice, precum adresa IP și tipul browserului, necesare pentru
            funcționare și securitate. Nu solicităm date bancare și nu procesăm plăți online.
          </p>
        </Section>

        <Section title="Cum le folosim">
          <ul className={list}>
            <li>pentru a vă răspunde și a pregăti comanda, la cererea dumneavoastră;</li>
            <li>pentru a proteja site-ul de mesaje abuzive, în baza interesului nostru legitim;</li>
            <li>pentru a respecta obligațiile legale, de exemplu cele contabile;</li>
            <li>pentru a număra vizitele, fără a vă identifica, în baza interesului nostru legitim;</li>
            <li>pentru a analiza în detaliu utilizarea site-ului, numai cu acordul dumneavoastră.</li>
          </ul>
          <p>Nu vindem datele dumneavoastră și nu le folosim pentru publicitate.</p>
        </Section>

        <Section title="Module cookie">
          <p>
            <strong>Necesare.</strong> Rețin în browserul dumneavoastră preferințele privind modulele cookie (6 luni),
            ora ultimului mesaj trimis (până la ștergerea datelor din browser) și platoul personalizat (până la
            închiderea paginii). Sunt întotdeauna active, deoarece asigură funcționarea site-ului.
          </p>
          <p>
            <strong>Analiză.</strong> Cu acordul dumneavoastră, folosim Microsoft Clarity pentru a înțelege cum este
            utilizat site-ul: paginile vizitate, interacțiunile cu acestea, tipul dispozitivului și zona aproximativă.
            Serviciul poate reda o vizită sub formă de înregistrare, în care textul introdus în formulare este ascuns.
            Modulele cookie sunt valabile cel mult un an, iar datele se păstrează între 30 de zile și 9 luni. Mai multe
            detalii găsiți în{" "}
            <a href="https://www.microsoft.com/ro-ro/privacy/privacystatement" {...ext}>
              politica Microsoft
            </a>
            .
          </p>
          <p>
            <strong>Statistici fără module cookie.</strong> Cu ajutorul Cloudflare Web Analytics vedem câte vizite are
            site-ul, ce pagini sunt deschise, de pe ce site ați ajuns la noi, țara și tipul dispozitivului. Serviciul nu
            folosește module cookie și nu vă urmărește pe alte site-uri.
          </p>
          <p>
            Site-ul funcționează la fel și fără modulele de analiză. Vă puteți modifica oricând opțiunea din{" "}
            <CookieSettingsButton className={link} />.
          </p>
        </Section>

        <Section title="Cui transmitem datele">
          <p>
            Lucrăm cu furnizori care ne ajută să menținem site-ul și să comunicăm cu dumneavoastră: Cloudflare
            (găzduire și statistici), Resend și Google (e-mail), WhatsApp (dacă ne scrieți acolo) și Microsoft (analiză, dacă v-ați dat
            acordul). Unii dintre aceștia pot prelucra date și în afara Uniunii Europene, cu respectarea garanțiilor
            prevăzute de GDPR. Putem transmite date autorităților, dacă legea ne obligă.
          </p>
        </Section>

        <Section title="Cât timp le păstrăm">
          <p>
            Păstrăm datele atât timp cât este necesar pentru a vă răspunde și a finaliza comanda, apoi le ștergem.
            Documentele contabile se păstrează pe perioada prevăzută de lege.
          </p>
        </Section>

        <Section title="Drepturile dumneavoastră">
          <p>
            Ne puteți cere oricând acces la datele dumneavoastră, corectarea, ștergerea sau transferul lor, precum și
            limitarea folosirii acestora. Vă puteți opune prelucrării și vă puteți retrage acordul în orice moment, fără
            a afecta prelucrarea de până atunci. Vă răspundem în cel mult o lună.
          </p>
          <p>
            Dacă nu sunteți mulțumit de răspunsul nostru, vă puteți adresa{" "}
            <a href="https://www.dataprotection.ro" {...ext}>
              Autorității Naționale de Supraveghere a Prelucrării Datelor cu Caracter Personal
            </a>
            .
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Pentru orice întrebare privind datele dumneavoastră, ne puteți scrie la {mail} sau ne puteți suna la{" "}
            <a href={telHref(site.phone)} className={link}>
              {site.phone}
            </a>
            . Putem actualiza această politică; versiunea în vigoare este întotdeauna cea de pe această pagină.
          </p>
        </Section>
      </div>
    </div>
  );
}
