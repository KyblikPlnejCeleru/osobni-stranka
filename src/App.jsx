import { useRef } from 'react';

const navigace = [
  ['#o-mne', 'O mně'], ['#postup', 'Jak pracuji'], ['#projekty', 'Projekty'],
  ['#dovednosti', 'Dovednosti'], ['#denik', 'Deník'], ['#brainrot', 'Brainrot'],
  ['#kante', 'Kanté'], ['#faq', 'FAQ'], ['#audity', 'Audity'], ['#kontakt', 'Kontakt'],
];

const statistiky = [['Projekty', '3'], ['Skauting', '7 let'], ['WCAG 2.2', '55 kritérií']];
const pravidla = [
  ['Sémantika před dekorací.', ' Nejdřív struktura, pak barvy.'],
  ['Klávesnice před myší.', ' Každý odkaz musí jít projet tabulátorem.'],
  ['Čitelnost před efektem.', ' Kontrast a velikost textu jsou pevné.'],
];
const postup = [
  ['Poslouchám a zjednoduším', 'Zjistím, co má stránka skutečně umět, a odstraním vše, co uživatele jen zpomalí.'],
  ['Stavím sémanticky', 'Nadpisy, seznamy, tabulka a landmarky dávají obsahu smysl ještě před prvním CSS pravidlem.'],
  ['Testuji jinými smysly', 'Projedu klávesnici, přiblížení, tmavý režim, vyšší kontrast a omezený pohyb.'],
];
const projekty = [
  {
    cislo: '01', img: 'assets/img/projekt-rozestnik.svg',
    alt: 'Ilustrace rozcestníku: okno prohlížeče se seznamem odkazů a kompasem',
    meta: 'Web · 2026', nadpis: 'Rozcestník pro začátečníky',
    text: 'Přehled studijních materiálů, který jsem udělal pro spolužáky. Každý odkaz má výstižný popis a celý seznam jde projet klávesnicí.',
    tagy: ['HTML', 'CSS', 'A11y'],
    href: 'mailto:potok@spsejecna.cz?subject=Dotaz%20k%20projektu%20Rozcestn%C3%ADk',
    odkaz: 'Zeptat se na rozcestník e-mailem',
  },
  {
    cislo: '02', img: 'assets/img/projekt-priroda.svg',
    alt: 'Ilustrace přírodního zápisníku: list, slunce, pták a malý náčrt krajiny',
    meta: 'Aplikace · 2025', nadpis: 'Zápisník přírody',
    text: 'Jednoduchá aplikace pro zaznamenávání pozorování z procházek. Zkouším na ní pracovat s daty, obrázky a s tím, aby se dala používat i v terénu.',
    tagy: ['Data', 'HTML', 'Mobilně'],
    href: 'mailto:potok@spsejecna.cz?subject=Dotaz%20k%20projektu%20Z%C3%A1pisn%C3%ADk%20p%C5%99%C3%ADrody',
    odkaz: 'Zeptat se na zápisník e-mailem',
  },
  {
    cislo: '03', img: 'assets/img/projekt-kalkulacka.svg',
    alt: 'Ilustrace sloupcového grafu s klesající linií znázorňující úsporu emisí',
    meta: 'Školní projekt · 2025', nadpis: 'Kalkulačka dopadu',
    text: 'Školní projekt, který spočítá orientační uhlíkovou stopu docházky do školy. Výsledky jsou textové, nejen barevné, aby byly čitelné pro každého.',
    tagy: ['Výpočet', 'Text', 'Graf'],
    href: 'mailto:potok@spsejecna.cz?subject=Dotaz%20k%20projektu%20Kalkula%C4%8Dka%20dopadu',
    odkaz: 'Zeptat se na kalkulačku e-mailem',
  },
];
const dovednosti = [
  ['HTML a sémantika', 'Pokročilý', 90, 'Struktura všech mých webů'],
  ['CSS a responzivní layout', 'Pokročilý', 85, 'Přizpůsobení telefonům i velkým obrazovkám'],
  ['Git a GitHub', 'Základy', 55, 'Práce ve větvích a pull requestech'],
  ['JavaScript a React', 'Základy', 50, 'Interakce v této React verzi webu'],
  ['Přístupnost (WCAG)', 'Základy', 60, 'Kontrola kontrastu, klávesnice a čtečky obrazovky'],
];
const denik = [
  ['2026 · teď', 'WCAG 2.2 v praxi', 'Procházím kritéria A a AA, měřím kontrast a zkouším stránku jen s klávesnicí.'],
  ['2026 · jaro', 'Práce s Gitem a PR', 'Větve, slučování a řešení konfliktů. Naučil jsem se, že konflikt není chyba, ale informace.'],
  ['Dál', 'React bez zbytečného JavaScriptu', 'Chci umět přidat interakci tak, aby zůstaly nativní ovládací prvky a vše šlo projet klávesnicí.'],
];
const kanteStavy = [
  ['Pozice', 'záloha, která kryje'], ['Režim', 'N’Golo Kanté'], ['Spojení', 'Kanté × Tung Sahur'],
];
const faq = [
  ['Proč řešíš přístupnost už u školního webu?', 'Protože přístupnost není dekorace navíc, ale základ dobrého HTML. Když odkaz funguje s klávesnicí a text má kontrast, prospěje to každému.'],
  ['Funguje stránka bez JavaScriptu?', 'Bez JavaScriptu se nenačte plný React obsah, ale v kořeni dokumentu zůstane krátká sémantická záloha s odkazem na zprávu o přístupnosti. Po načtení jsou FAQ a odkazy nativní prvky bez vlastních skriptů.'],
  ['Projde se N’Golo Kanté na webu?', 'Ano jako motiv, ne jako oficiální spolupráce. Ilustrace je vlastní, bez textu v obrázku a s popisným altem – stejně jako Tung Tung Tung Sahur.'],
  ['Co znamená „Sigeon Pex“?', 'Je to moje interní označení pro režim, kdy se sémantika potká s internetovým chaosem. V praxi znamená: udělat věci pořádně a přitom si u toho hrát.'],
  ['Kde najdu zprávu o přístupnosti?', 'V patičce je odkaz „Zpráva o přístupnosti“. Najdete v ní 55 kritérií WCAG 2.2 A/AA a deset konkrétních nálezů s hashi oprav.'],
  ['Půjde stránka vytisknout?', 'Ano. Tiskový styl odstraní navigaci, tlačítka a dekorace, zachová text, nadpisy, tabulku i odkazy.'],
];
const audity = [
  ['Lighthouse', '100 / 100 / 100', 'A11y · Best Practices · SEO'],
  ['WAVE', '0 / 0 / 0', 'Errors · Contrast · Alerts'],
  ['W3C HTML', '0 hlášek', 'Bez chyb i varování'],
  ['WCAG 2.2', '55 kritérií', 'Úrovně A a AA, bez 4.1.1'],
];

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="logo" href="#hlavni" aria-label="potok – zpět na začátek stránky">
          <img src="assets/img/dekorace.svg" alt="" width="24" height="24" />
          potok
        </a>
        <nav aria-label="Hlavní navigace">
          <ul className="nav-list">
            {navigace.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="uvod" className="uvod" aria-labelledby="uvod-nadpis">
      <img className="hero-vzor" src="assets/img/hero-vzor.svg" alt="" width="320" height="320" />
      <div className="hero-obsah">
        <p className="eyebrow">Student · tvůrce · přístupnost</p>
        <h1 id="uvod-nadpis">Ahoj, jsem <span className="jmeno">potok.</span></h1>
        <p className="hero-lead">
          Stavím weby, které obstojí i bez dokonalého displeje, rychlé myši
          nebo nastavení, které používám sám. Sémantika nejdřív, efekty až potom.
          Teď s Reactem, ale pořád s ohledem na klávesnici.
        </p>
        <p className="status">
          <span className="status-bod" aria-hidden="true" />
          Právě se učím: React, testování s čtečkou obrazovky a N’Golo Kanté
        </p>
        <div className="hero-akce">
          <a className="tlacitko" href="#projekty">Prohlédnout projekty</a>
          <a className="tlacitko tlacitko--sekundarni" href="#postup">Jak pracuji</a>
        </div>
      </div>
      <dl className="statistiky">
        {statistiky.map(([dt, dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
      </dl>
    </section>
  );
}

function About() {
  return (
    <section id="o-mne" aria-labelledby="o-mne-nadpis">
      <h2 id="o-mne-nadpis">O mně</h2>
      <div className="o-mne-obsah">
        <img className="avatar" src="assets/img/avatar.svg" alt="Ilustrovaný portrét potoka: usmívající se student v modré košili" width="400" height="400" />
        <div className="o-mne-text">
          <p>
            Jsem student střední školy a ve volném čase stavím malé weby a nástroje.
            Nejvíc mě baví převádět složité věci na jednoduché rozhraní, které zvládne
            i člověk se čtečkou obrazovky nebo s nastavením, které se liší od mého.
          </p>
          <p>
            Když zrovna nekoukám do editoru, chodím do přírody, fotím ji a zapisuji si
            pozorování. Sedm let se věnuji skautingu, kde se učím zodpovědnosti
            a týmové práci.
          </p>
          <ul className="pravidla">
            {pravidla.map(([strong, text]) => (
              <li key={strong}><span aria-hidden="true">→</span><strong>{strong}</strong>{text}</li>
            ))}
          </ul>
          <blockquote className="citace">
            <span className="citace-znak" aria-hidden="true">“</span>
            <p>„Pozornost je nejvzácnější a nejčistší forma velkorysosti.“</p>
            <p><cite>Simone Weil</cite></p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="postup" aria-labelledby="postup-nadpis">
      <h2 id="postup-nadpis">Jak pracuji</h2>
      <p>Tři kroky, které opakuji u každého webu, od školního projektu po rozcestník pro spolužáky.</p>
      <ol className="postup">
        {postup.map(([nadpis, text]) => <li key={nadpis}><h3>{nadpis}</h3><p>{text}</p></li>)}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projekty" aria-labelledby="projekty-nadpis">
      <h2 id="projekty-nadpis">Projekty a zájmy</h2>
      <p>Vybral jsem tři věci, které jsem udělal a které mě dodnes baví.</p>
      <ul className="karty">
        {projekty.map((p) => (
          <li className="karta" key={p.nadpis}>
            <span className="karta-cislo" aria-hidden="true">{p.cislo}</span>
            <img src={p.img} alt={p.alt} width="640" height="360" loading="lazy" />
            <p className="karta-meta">{p.meta}</p>
            <h3>{p.nadpis}</h3>
            <p>{p.text}</p>
            <ul className="tagy">{p.tagy.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            <p><a href={p.href}>{p.odkaz}</a></p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section id="dovednosti" aria-labelledby="dovednosti-nadpis">
      <h2 id="dovednosti-nadpis">Dovednosti</h2>
      <p>Přehled toho, co umím a kde to zatím jen zkouším. Slovo u každé úrovně je vždy hlavní informace, pruh je jen vizuální pomůcka.</p>
      <table className="tabulka">
        <caption>Přehled mých dovedností a zkušeností</caption>
        <thead>
          <tr><th scope="col">Dovednost</th><th scope="col">Úroveň</th><th scope="col">Kde ji používám</th></tr>
        </thead>
        <tbody>
          {dovednosti.map(([nazev, uroven, hodnota, pouziti]) => (
            <tr key={nazev}>
              <th scope="row">{nazev}</th>
              <td>
                <span className="uroven-text">{uroven}</span>
                <span className="ukazatel" aria-hidden="true" style={{ '--uroven': `${hodnota}%` }} />
              </td>
              <td>{pouziti}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Diary() {
  return (
    <section id="denik" aria-labelledby="denik-nadpis">
      <h2 id="denik-nadpis">Deník dovedností</h2>
      <p>Deník dovedností: co už umím, co zkouším a co mě čeká.</p>
      <ol className="casova-osa">
        {denik.map(([obdobi, nadpis, text]) => (
          <li key={nadpis}><span className="obdobi">{obdobi}</span><h3>{nadpis}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  );
}

function Brainrot() {
  return (
    <section id="brainrot" aria-labelledby="brainrot-nadpis">
      <div className="brainrot-panel">
        <div className="brainrot-text">
          <p className="eyebrow">Bonus režim · Sigeon Pex</p>
          <h2 id="brainrot-nadpis">Tung Tung Tung Sahur</h2>
          <p>
            Když skončí sémantika a začne internet: dřevěný bubeník s pálkou hlídá
            sahur a nenechá tě v klidu. Mega brainrot, ale pořád s pořádným
            kontrastem a plnou ovladatelností z klávesnice.
          </p>
          <ul className="brainrot-stavy">
            <li><span className="brainrot-badge">Režim</span> mega brainrot</li>
            <li><span className="brainrot-badge">Signál</span> tung tung tung sahur</li>
            <li><span className="brainrot-badge">Speciál</span> sigeon pex</li>
          </ul>
          <p className="brainrot-poznamka">
            Vlastní ilustrace, žádné cizí foto a žádný text v obrázku.
          </p>
          <a className="tlacitko tlacitko--sekundarni" href="#kontakt">Poslat mi meme</a>
        </div>
        <img
          className="brainrot-obrazek"
          src="assets/img/tung-tung-tung-sahur.svg"
          alt="Vlastní ilustrace dřevěného bubnu s tváří a pálkou, inspirovaná memem Tung Tung Tung Sahur"
          width="640"
          height="640"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Kante() {
  return (
    <section id="kante" aria-labelledby="kante-nadpis">
      <div className="kante-panel">
        <div className="kante-text">
          <p className="eyebrow">Fotbalový režim · N’Golo Kanté</p>
          <h2 id="kante-nadpis">Kantéův princip: pracovat, necválit</h2>
          <p>
            N’Golo Kanté je pro mě zkratka pro tichou práci uprostřed pole: krýt,
            běžet, vrátit míč a nechat ostatní hrát. Přesně to chci i od svého webu –
            žádné zbytečné efekty, ale spolehlivost, kterou pocítí i člověk s klávesnicí.
            A když se potká se Sahurem, vznikne brainrot, který drží pozici.
          </p>
          <ul className="brainrot-stavy">
            {kanteStavy.map(([badge, text]) => (
              <li key={badge}><span className="brainrot-badge">{badge}</span> {text}</li>
            ))}
          </ul>
          <p className="brainrot-poznamka">
            Vlastní ilustrace, žádná cizí fotka a žádný text v obrázku. Motiv, ne oficiální spolupráce.
          </p>
          <a className="tlacitko tlacitko--sekundarni" href="#postup">Podívat se na můj postup</a>
        </div>
        <img
          className="kante-obrazek"
          src="assets/img/kante.svg"
          alt="Vlastní ilustrace fotbalisty v modrém dresu s míčem, inspirovaná N’Golo Kantém"
          width="640"
          height="640"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-nadpis">
      <h2 id="faq-nadpis">Časté otázky</h2>
      <p>Krátké odpovědi na to, co se lidé ptají nejčastěji. Otázky se rozbalují klávesnicí.</p>
      <div className="faq">
        {faq.map(([otazka, odpoved]) => (
          <details className="faq-polozka" key={otazka}>
            <summary>{otazka}</summary>
            <p>{odpoved}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Audits() {
  return (
    <section id="audity" aria-labelledby="audity-nadpis">
      <div className="audity-panel">
        <div className="audity-text">
          <p className="eyebrow">Razítka kvality</p>
          <h2 id="audity-nadpis">Auditní razítka</h2>
          <p>
            Čísla nejsou samoúčelná. Každé z nich znamená konkrétní kontrolu,
            kterou jsem na nasazené stránce reálně provedl.
          </p>
        </div>
        <dl className="audity-mrize">
          {audity.map(([dt, strong, span]) => (
            <div key={dt}><dt>{dt}</dt><dd><strong>{strong}</strong><span>{span}</span></dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="kontakt" aria-labelledby="kontakt-nadpis">
      <div className="kontakt-panel">
        <div>
          <p className="eyebrow">Napište mi</p>
          <h2 id="kontakt-nadpis">Máte nápad nebo otázku?</h2>
          <p>
            Rád si o projektu promluvím – klidně jen pár vět. Nejrychlejší je e-mail,
            odpovídám zpravidla do dvou dnů.
          </p>
          <ul className="kontakt-seznam">
            <li>E-mail: <a href="mailto:potok@spsejecna.cz">potok@spsejecna.cz</a></li>
            <li>GitHub: <a href="https://github.com/potok">github.com/potok</a></li>
          </ul>
        </div>
        <a className="tlacitko" href="mailto:potok@spsejecna.cz">Napsat e-mail</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>© 2026 potok. Postaveno v Reactu se sémantickým HTML a ohledem na WCAG 2.2 AA.</p>
      <p>
        <a href="ACCESSIBILITY.md">Zpráva o přístupnosti</a>
        <a href="#audity">Audity</a>
        <a href="#hlavni">Nahoru ↑</a>
      </p>
    </footer>
  );
}

export default function App() {
  const mainRef = useRef(null);

  return (
    <>
      <a className="skip-link" href="#hlavni" onClick={() => mainRef.current?.focus()}>
        Přeskočit na hlavní obsah
      </a>
      <Header />
      <main id="hlavni" ref={mainRef} tabIndex={-1}>
        <Hero />
        <About />
        <Process />
        <Projects />
        <Skills />
        <Diary />
        <Brainrot />
        <Kante />
        <Faq />
        <Audits />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
