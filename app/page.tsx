'use client';

import { useState } from "react";

const news = [
  "ഇ-ഗവേണൻസ് അവാർഡ്: നാമനിർദേശം ക്ഷണിച്ചു",
  "എ.പി.ജെ. അബ്ദുൽ കലാം സ്‌കോളർഷിപ്പ്: തീയതി നീട്ടി",
  "കുട്ടികളുടെ ആധാർ പുതുക്കൽ; സെപ്റ്റംബർ വരെ സൗജന്യം",
  "IFFK ഡെലിഗേറ്റ് രജിസ്ട്രേഷൻ ആരംഭിച്ചു",
  "ബയോമെട്രിക് മസ്റ്ററിംഗ് പൂർത്തിയാക്കണം",
  "നിയമസഭാ സാഹിത്യോത്സവം: മത്സരങ്ങൾ സംഘടിപ്പിക്കും",
  "ഭരണഘടനാ ദിനാചരണം നവംബർ 26ന്",
  "സ്കൂൾ കായികമേള: മാധ്യമ അവാർഡിന് അപേക്ഷിക്കാം",
];

const portals = [
  ["നമ്മുടെ കേരളം", "വിവിധ ഈ സേവനങ്ങൾ ലഭ്യമാകുന്നതിനായുള്ള ഏകജാലക സംവിധാനം"],
  ["സേവനങ്ങൾ ഡാഷ്ബോർഡ്", "അപേക്ഷകൾ തീർപ്പാക്കുന്നതിലെ വകുപ്പുകളുടെ പ്രവർത്തനമികവ് അറിയാം"],
  ["കോവിഡ് ഡാഷ്ബോർഡ്", "കോവിഡ് 19 ആയി ബന്ധപ്പെട്ട സംസ്ഥാനത്തെ സമഗ്ര സ്ഥിതിവിവരകണക്ക്"],
  ["ഡോക്യുമെന്റ് പോർട്ടൽ", "സർക്കാർ ഉത്തരവ്, മന്ത്രി സഭ തീരുമാനങ്ങൾ, സർക്കുലർ, നോട്ടിഫിക്കേഷൻ തുടങ്ങിയ വിവരങ്ങൾക്ക്"],
  ["നോട്ടീസ് ബോർഡ് പോർട്ടൽ", "ദർഘാസുകൾ, അച്ചടക്കനടപടികൾ, പ്രഖ്യാപനങ്ങൾ, അറിയിപ്പുകൾ തുടങ്ങിയ വിവരങ്ങൾക്ക്"],
  ["സാമൂഹിക സന്നദ്ധ സേന", "സന്നദ്ധസേന പ്രവർത്തകരായി രജിസ്റ്റർ ചെയ്യുക, പ്രവർത്തനങ്ങളിൽ പങ്കാളിയാകുക."],
  ["മലയാളം പഠിക്കാം", "ദൃശ്യ-ശ്രാവ്യ ഇന്ററാക്ടീവ്-ഗെയിം ടൂളുകളിലൂടെ മലയാളം പഠിക്കാം"],
  ["പരാതി പരിഹാര പോർട്ടൽ", "മുഖ്യമന്ത്രിയുടെ പൊതുജന പരാതി പരിഹാര സംവിധാനം"],
];

const initiatives = [
  ["പ്രിയദർശിനി ഓട്ടം തുടരുകയാണ്.", "സ്ത്രീ ശാക്തീകരണത്തിന്റെ പുതു പ്രതീക്ഷയായി, സ്ത്രീകളുടെ സാമൂഹിക-സാമ്പത്തിക മുന്നേറ്റത്തിന് കരുത്തായി."],
  ["അക്ഷയ @ 25", "ഡിജിറ്റൽ സാക്ഷരതയും പൗരകേന്ദ്രിത സേവനവിതരണവും ശക്തിപ്പെടുത്തിയ അക്ഷയയുടെ 25 വർഷങ്ങൾ."],
  ["സുസ്ഥിര വികസന ലക്ഷ്യങ്ങൾ", "സുസ്ഥിരവും ഉൾക്കൊള്ളുന്നതുമായ കേരളത്തിനായുള്ള സംസ്ഥാനത്തിന്റെ മുന്നേറ്റങ്ങൾ."],
];

const achievements = [
  "മിഷൻ സമുദ്ര: വിഴിഞ്ഞം തുറമുഖം വഴി ആദ്യ പ്രധാന ഇറക്കുമതി ചരക്കുനീക്കം കോട്ടയം പോർട്ടിലേക്ക്",
  "ഡിജിറ്റലായി മോട്ടോര്‍ തൊഴിലാളി ക്ഷേമനിധി ബോര്‍ഡ്: മൊബൈല്‍ ആപ്പിന് വൻ സ്വീകാര്യത",
  "വിഴിഞ്ഞം അന്താരാഷ്ട്ര തുറമുഖം പുതിയ വാണിജ്യഘട്ടത്തിലേക്ക്; ആദ്യ ഇറക്കുമതി കണ്ടെയ്നർ തീരത്ത്",
];

const navLinks = [
  ["ഹോം", "#home"],
  ["കേരളം", "#kerala"],
  ["സർക്കാർ", "#government"],
  ["ഇൻവെസ്റ്റ് കേരള", "#initiatives"],
  ["ഡോക്യുമെന്റ്സ്", "#documents"],
  ["നോട്ടീസ് ബോർഡ്", "#news"],
  ["സൈബർ സുരക്ഷ", "#useful-info"],
  ["ഇ-സേവനങ്ങൾ", "#portals"],
  ["ബന്ധപ്പെടുക", "#contact"],
];

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      {eyebrow && <p className="mb-2 text-sm font-bold tracking-widest text-[#176B45]">{eyebrow}</p>}
      <h2 className="text-2xl font-bold md:text-3xl">{children}</h2>
    </div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      label: "ആനുകാലികം",
      title: "അക്ഷയ @ 25: ഇ-സാക്ഷരതയിൽ നിന്ന് ഡിജിറ്റൽ ഭരണനിർവഹണത്തിലേക്ക് കേരളത്തിന്റെ മുന്നേറ്റം",
      excerpt: "കേരളത്തിന്റെ ഡിജിറ്റൽ സാക്ഷരതയ്ക്കും ഇ-ഗവേണൻസ് മുന്നേറ്റങ്ങൾക്കും അടിത്തറ പാകിയ അക്ഷയ പദ്ധതി 25-ാം വർഷത്തിലേക്ക് പ്രവേശിക്കുന്നു.",
      date: "അവസാനമായി അപ്ഡേറ്റ് ചെയ്തത് : 17-11-2026",
    },
    { label: "പുതിയ വാർത്ത", title: news[0], excerpt: "കേരള സർക്കാരിന്റെ പുതിയ അറിയിപ്പുകളും സേവന വിവരങ്ങളും ഇവിടെ അറിയാം.", date: "പുതിയ വാർത്തകൾ" },
    { label: "പുതിയ വാർത്ത", title: news[1], excerpt: "വിദ്യാർത്ഥികൾക്കും പൊതുജനങ്ങൾക്കും പ്രയോജനകരമായ സർക്കാർ അറിയിപ്പ്.", date: "പുതിയ വാർത്തകൾ" },
  ];
  const slide = slides[activeSlide];
  const moveSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <main id="home" className="min-h-screen bg-[#F8F6EF] text-[#17324D]">
      <div className="bg-[#17324D] px-4 py-2 text-center text-xs text-white">
        Unofficial redesign concept · കേരള സർക്കാരിന്റെ ഔദ്യോഗിക വെബ്സൈറ്റ് അല്ല
      </div>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3">
        ഉള്ളടക്കത്തിലേക്ക് പോകുക
      </a>

      <header className="border-b border-[#dce5dc] bg-[#F8F6EF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5">
          <a href="#home" className="flex items-center gap-3" aria-label="കേരളം ഹോം">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#176B45] text-xl font-bold text-white">കേ</span>
            <span><span className="block text-lg font-bold leading-tight">കേരളം</span><span className="text-xs tracking-wide text-[#587064]">ജനങ്ങൾ · പുരോഗതി · സമൃദ്ധി</span></span>
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="language">ഭാഷ തിരഞ്ഞെടുക്കുക</label>
            <select id="language" className="rounded-lg border border-[#dce5dc] bg-white px-3 py-2 text-sm">
              <option>മലയാളം</option><option>English</option>
            </select>
            <form action="#news" className="flex">
              <label htmlFor="site-search" className="sr-only">തിരയുക</label>
              <input id="site-search" type="search" placeholder="തിരയുക" className="w-32 rounded-l-lg border border-[#dce5dc] bg-white px-3 py-2 text-sm sm:w-48" />
              <button className="rounded-r-lg bg-[#176B45] px-3 py-2 text-sm font-semibold text-white" type="submit">തിരയുക</button>
            </form>
          </div>
        </div>
        <nav aria-label="പ്രധാന നാവിഗേഷൻ" className="border-t border-[#dce5dc]">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 text-sm font-medium">
            {navLinks.map(([label, href]) => <a key={href} href={href} className="shrink-0 rounded-full px-3 py-2 transition hover:bg-[#E3EEE7] hover:text-[#176B45]">{label}</a>)}
          </div>
        </nav>
      </header>

      <div id="main-content">
        <section id="kerala" aria-label="പ്രധാന വാർത്ത" className="bg-[#E3EEE7]">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.3fr_0.7fr] md:py-16">
            <article aria-live="polite" className="fade-up flex flex-col justify-center">
              <p className="mb-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-xs font-bold tracking-widest text-[#176B45]">{slide.label}</p>
              <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">{slide.title}</h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-[#52685D]">{slide.excerpt}</p>
              <p className="mt-4 text-sm text-[#64756B]">{slide.date}</p>
              <div className="mt-8 flex items-center gap-3">
                <a href="#featured-article" className="rounded-full bg-[#176B45] px-5 py-3 font-semibold text-white transition hover:bg-[#125638]">കൂടുതൽ വായിക്കുക</a>
                <button type="button" onClick={() => moveSlide(-1)} aria-label="മുൻ വാർത്ത" className="grid h-11 w-11 place-items-center rounded-full border border-[#176B45]/30 bg-white text-lg transition hover:bg-[#176B45] hover:text-white">←</button>
                <button type="button" onClick={() => moveSlide(1)} aria-label="അടുത്ത വാർത്ത" className="grid h-11 w-11 place-items-center rounded-full border border-[#176B45]/30 bg-white text-lg transition hover:bg-[#176B45] hover:text-white">→</button>
                <span className="text-sm text-[#64756B]">{activeSlide + 1} / {slides.length}</span>
              </div>
            </article>
            <aside className="fade-up fade-up-delay-1 rounded-[2rem] bg-[#176B45] p-8 text-white shadow-xl md:p-10">
              <p className="text-sm font-semibold tracking-widest text-[#D6A84B]">സർക്കാർ</p>
              <h2 className="mt-3 text-2xl font-bold">കേരളത്തിന്റെ ഭരണനേതൃത്വം</h2>
              <p className="mt-5 text-sm text-white/70">കേരളത്തിന്റെ ജനാധിപത്യ സ്ഥാപനങ്ങളെയും ഭരണനേതൃത്വത്തെയും പരിചയപ്പെടാം.</p>
              <a href="#government" className="mt-8 inline-flex rounded-full bg-white px-5 py-3 font-semibold text-[#176B45] transition hover:bg-[#F8F6EF]">സർക്കാർ വിഭാഗം കാണുക</a>
            </aside>
          </div>
        </section>

        <section id="government" className="mx-auto max-w-7xl px-5 py-16">
          <SectionTitle eyebrow="കേരള സർക്കാർ">സർക്കാർ</SectionTitle>
          <div className="grid gap-5 sm:grid-cols-2">
            {[["ഗവർണർ", "ശ്രീ. ഓം പ്രകാശ് മാഥുർ", "ഭരണഘടനാപരമായ തലവൻ"], ["മുഖ്യമന്ത്രി", "ശ്രീ വി. ഡി. സതീശൻ", "കേരളത്തിന്റെ മുഖ്യമന്ത്രി"]].map(([title, name, detail], index) => (
              <article key={title} className={`fade-up ${index ? "fade-up-delay-1" : ""} flex items-center gap-5 rounded-2xl border border-[#dce5dc] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}>
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#E3EEE7] text-2xl font-bold text-[#176B45]">{index === 0 ? "ഗ" : "മു"}</div>
                <div><p className="text-sm font-semibold text-[#176B45]">{title}</p><h3 className="mt-1 text-xl font-bold">{name}</h3><p className="mt-2 text-sm text-[#64756B]">{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="featured-article" className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[0.35fr_0.65fr]">
            <div className="rounded-3xl bg-[#D6A84B]/20 p-8"><p className="text-sm font-bold tracking-widest text-[#176B45]">ആനുകാലികം</p><p className="mt-4 text-5xl font-bold text-[#176B45]">25</p><p className="mt-2 text-lg font-bold">അക്ഷയയുടെ വർഷങ്ങൾ</p></div>
            <article className="fade-up">
              <h2 className="text-2xl font-bold leading-snug md:text-3xl">അക്ഷയ @ 25: ഇ-സാക്ഷരതയിൽ നിന്ന് ഡിജിറ്റൽ ഭരണനിർവഹണത്തിലേക്ക് കേരളത്തിന്റെ മുന്നേറ്റം</h2>
              <p className="mt-5 leading-8 text-[#52685D]">കേരളത്തിന്റെ ഡിജിറ്റൽ സാക്ഷരതയ്ക്കും ഇ-ഗവേണൻസ് മുന്നേറ്റങ്ങൾക്കും അടിത്തറ പാകിയ അക്ഷയ പദ്ധതി 25-ാം വർഷത്തിലേക്ക് പ്രവേശിക്കുന്നു. വിവരസാങ്കേതികവിദ്യയുടെ പ്രയോജനങ്ങൾ സമൂഹത്തിലെ എല്ലാ വിഭാഗം ജനങ്ങളിലേക്കും എത്തിക്കുക, ഡിജിറ്റൽ സാക്ഷരത വ്യാപിപ്പിക്കുക, സർക്കാർ സേവനങ്ങൾ കൂടുതൽ ലളിതമായും സുതാര്യമായും ജനങ്ങൾക്ക് ലഭ്യമാക്കുക എന്നീ ലക്ഷ്യങ്ങളോടെ ആരംഭിച്ച പദ്ധതി, ഇന്ന് സംസ്ഥാനത്തിന്റെ ഇ-ഗവേണൻസ് സംവിധാനത്തിലെ പ്രധാന സേവനശൃംഖലയായി വളർന്നിരിക്കുന്നു.</p>
              <p className="mt-4 leading-8 text-[#52685D]">ഡിജിറ്റൽ ഉൾക്കൊള്ളൽ ഉറപ്പാക്കുന്നതിലും പൗരകേന്ദ്രിത സേവനവിതരണം ശക്തിപ്പെടുത്തുന്നതിലും സാങ്കേതികവിദ്യാധിഷ്ഠിത ഭരണനിർവഹണത്തിന് പിന്തുണ നൽകുന്നതിലും അക്ഷയയുടെ 25 വർഷത്തെ പ്രവർത്തനം നിർണായക പങ്കുവഹിക്കുന്നു.</p>
              <p className="mt-5 text-sm text-[#64756B]">അവസാനമായി അപ്ഡേറ്റ് ചെയ്തത് : 17-11-2026</p>
            </article>
          </div>
        </section>

        <section id="news" className="mx-auto max-w-7xl px-5 py-16">
          <SectionTitle eyebrow="ആനുകാലികം">പുതിയ വാർത്തകൾ</SectionTitle>
          <div className="grid gap-3 md:grid-cols-2">
            {news.map((item, index) => <a key={item} href="#news" className="flex items-center justify-between gap-4 rounded-xl border border-[#dce5dc] bg-white p-4 transition hover:border-[#176B45]/40 hover:bg-[#E3EEE7]"><span className="font-semibold">{item}</span><span className="text-[#176B45]">{index % 2 ? "↗" : "→"}</span></a>)}
          </div>
        </section>

        <section id="useful-info" className="bg-[#E3EEE7] py-14">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[0.8fr_1.2fr]">
            <div><p className="text-sm font-bold tracking-widest text-[#176B45]">ഇന്നത്തെ വാക്ക്</p><h2 className="mt-3 text-3xl font-bold">അംശകം</h2><p className="mt-3 leading-7 text-[#52685D]">അംശം, പങ്ക്, ഓഹരി, ഭാഗം; ഒരു നക്ഷത്ര ദിവസത്തിന്‍റെ നാലിലൊരു ഭാഗം; മുപ്പതു ദിവസം കൊണ്ടുള്ള ഒരു മാസത്തിലെ ഒരു ദിവസം; രാശിയുടെ ഒരു ഭാഗം</p></div>
            <div><SectionTitle eyebrow="ഉപയോഗപ്രദമായ വിവരങ്ങൾ">സേവന വിവരങ്ങൾ</SectionTitle><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{["അവധി ദിനങ്ങൾ 2027", "അവശ്യ ഫോൺ നമ്പറുകൾ", "മലയാളം ഫോണ്ട്", "അവധി ദിനങ്ങൾ 2026"].map((item) => <a key={item} href="#useful-info" className="rounded-xl bg-white p-4 text-sm font-semibold transition hover:-translate-y-1 hover:shadow-md">{item}<span className="mt-2 block text-[#176B45]">കൂടുതൽ അറിയുക →</span></a>)}</div></div>
          </div>
        </section>

        <section id="initiatives" className="mx-auto max-w-7xl px-5 py-16">
          <SectionTitle eyebrow="പദ്ധതികൾ">ഇനിഷ്യേറ്റിവ്സ്</SectionTitle>
          <div className="grid gap-5 md:grid-cols-3">{initiatives.map(([title, description], index) => <article key={title} className={`fade-up ${index ? "fade-up-delay-1" : ""} rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}><span className="text-sm font-bold text-[#176B45]">0{index + 1} / സംരംഭം</span><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-[#64756B]">{description}</p><a href="#initiatives" className="mt-5 inline-block font-semibold text-[#176B45]">കൂടുതൽ വായിക്കുക →</a></article>)}</div>
        </section>

        <section id="portals" className="bg-[#17324D] py-16 text-white">
          <div className="mx-auto max-w-7xl px-5">
            <SectionTitle eyebrow="ഓൺലൈൻ സേവനങ്ങൾ">നമ്മുടെ കേരളം</SectionTitle>
            <p className="-mt-4 mb-8 max-w-2xl leading-7 text-white/70">സർക്കാർ സേവനങ്ങളിലേക്കും വിവരങ്ങളിലേക്കും ഒരൊറ്റ ഇടത്തിൽ നിന്ന് പ്രവേശിക്കാം.</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{portals.map(([title, description], index) => <a id={index === 3 ? "documents" : undefined} key={title} href="#portals" className="fade-up rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:-translate-y-1 hover:bg-white/10"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#D6A84B] font-bold text-[#17324D]">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-white/70">{description}</p><span className="mt-5 inline-block text-sm font-semibold text-[#D6A84B]">പോർട്ടൽ സന്ദർശിക്കുക →</span></a>)}</div>
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl px-5 py-16">
          <SectionTitle eyebrow="കേരളത്തിന്റെ മുന്നേറ്റങ്ങൾ">നേട്ടങ്ങൾ</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">{achievements.map((item) => <article key={item} className="rounded-2xl border border-[#dce5dc] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"><span className="text-2xl text-[#D6A84B]">✦</span><h3 className="mt-4 font-bold leading-7">{item}</h3><a href="#achievements" className="mt-4 inline-block text-sm font-semibold text-[#176B45]">കൂടുതൽ വായിക്കുക →</a></article>)}</div>
        </section>

        <section id="tourism" className="bg-[#E3EEE7] py-14">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 md:flex-row md:items-center">
            <div><p className="text-sm font-bold tracking-widest text-[#176B45]">ദൈവത്തിന്റെ സ്വന്തം നാട്</p><h2 className="mt-2 text-3xl font-bold">കേരളം ടൂറിസം</h2></div>
            <div className="flex flex-wrap gap-3">{["കേരളത്തെ അറിയൂ", "എത്തിച്ചേരാൻ ഉള്ള മാർഗങ്ങൾ", "പ്രധാന കേന്ദ്രങ്ങൾ", "എവിടെ പോകാം", "ഗാലറി", "സെന്ററുകൾ"].map((item) => <a key={item} href="#tourism" className="rounded-full bg-white px-4 py-2 text-sm font-semibold transition hover:bg-[#176B45] hover:text-white">{item}</a>)}</div>
          </div>
        </section>

        <section id="government-links" className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2">
          <div><SectionTitle eyebrow="ഓൺലൈൻ സാന്നിധ്യം">സർക്കാർ ലിങ്കുകൾ</SectionTitle><div className="grid grid-cols-2 gap-3">{["കേരള സ്റ്റാർട്ടപ്പ് മിഷൻ", "ടെക്നോപാർക്ക്", "ഐ.ടി. മിഷൻ", "കേരള ഐ.ടി.", "കേരള ഓപ്പൺ ഡാറ്റ", "കേരള ജിയോ പോർട്ടൽ"].map((item) => <a key={item} href="#government-links" className="rounded-xl border border-[#dce5dc] bg-white p-4 font-semibold transition hover:border-[#176B45] hover:text-[#176B45]">{item} →</a>)}</div></div>
          <div><SectionTitle eyebrow="പൊതു പങ്കാളിത്തം">ഇ-പങ്കാളിത്തം</SectionTitle><div className="grid grid-cols-2 gap-3">{["ഡിസ്കഷൻ ഫോറം", "അഭിപ്രായ വോട്ടെടുപ്പ്", "പ്രതികരണം", "ഇ-പങ്കാളിത്തം"].map((item) => <a key={item} href="#government-links" className="rounded-xl bg-[#E3EEE7] p-4 font-semibold transition hover:bg-[#176B45] hover:text-white">{item} →</a>)}</div></div>
        </section>
      </div>

      <footer id="contact" className="bg-[#17324D] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div><h2 className="text-xl font-bold">ബന്ധപ്പെടുക</h2><p className="mt-4 leading-7 text-white/75">സാങ്കേതിക,<br />വൃന്ദാവൻ ഗാർഡൻസ്<br />പട്ടം പി. ഒ. തിരുവനന്തപുരം - 695004</p><p className="mt-3 text-white/75">ടെലഫോൺ: +91 471 2525444, 2525430</p></div>
          <div><h2 className="text-xl font-bold">മൊബൈൽ ആപ്പുകൾ</h2><a href="#contact" className="mt-4 inline-block text-[#D6A84B] hover:underline">മൊബൈൽ അപ്പ്ലിക്കേഷനുകൾ ഡൗൺലോഡ് ചെയ്യുക →</a><h3 className="mt-7 font-bold">നോട്ടിഫിക്കേഷൻ ലഭ്യമാക്കാം</h3><p className="mt-2 text-sm leading-6 text-white/70">വെബ്പോർട്ടലിലെ വിവരങ്ങൾ നോട്ടിഫിക്കേഷൻ ലഭിക്കുന്നതിന് മൊബൈൽ നമ്പർ നൽകുക.</p><form className="mt-3 flex gap-2" action="#contact"><label className="sr-only" htmlFor="mobile-number">മൊബൈൽ നമ്പർ</label><input id="mobile-number" type="tel" placeholder="മൊബൈൽ നമ്പർ" className="min-w-0 flex-1 rounded-lg bg-white px-3 py-2 text-[#17324D]" /><button type="submit" className="rounded-lg bg-[#D6A84B] px-3 py-2 font-semibold text-[#17324D]">സബ്സ്ക്രൈബ്</button></form></div>
          <div><h2 className="text-xl font-bold">സർക്കാർ ലിങ്കുകൾ</h2><ul className="mt-4 space-y-2 text-sm text-white/75">{["കേരള സ്റ്റാർട്ടപ്പ് മിഷൻ", "ടെക്നോപാർക്ക്", "ഐ.ടി. മിഷൻ", "കേരള ഐ.ടി.", "കേരള ഓപ്പൺ ഡാറ്റ", "കേരള ജിയോ പോർട്ടൽ"].map((item) => <li key={item}><a href="#government-links" className="hover:text-[#D6A84B]">{item}</a></li>)}</ul></div>
          <div><h2 className="text-xl font-bold">വിവരങ്ങൾ</h2><ul className="mt-4 space-y-2 text-sm text-white/75">{["പോര്‍ട്ടലിനെക്കുറിച്ച്", "ഹൈപ്പർലിങ്ക് നയം", "സ്വകാര്യതാ നയം", "നിരാകരണം", "പകർപ്പവകാശ നയം", "വ്യവസ്ഥകളും നിബന്ധനകളും", "സൈറ്റിൽ എന്താണ് പുതിയത്", "സഹായം", "പതിവ് ചോദ്യങ്ങൾ"].map((item) => <li key={item}><a href="#contact" className="hover:text-[#D6A84B]">{item}</a></li>)}</ul></div>
        </div>
        <div className="border-t border-white/15 px-5 py-6 text-center text-sm leading-6 text-white/65">Unofficial redesign concept · കേരള സർക്കാരിന്റെ ഔദ്യോഗിക വെബ് പോർട്ടൽ അല്ല<br />കേരള സംസ്ഥാന ഐടി മിഷന്റെ ഉടമസ്ഥതയിലുള്ള പോർട്ടലിന്റെ രൂപകൽപ്പന സി-ഡിറ്റും ഉള്ളടക്കം വിവര പൊതുജന സമ്പർക്ക വകുപ്പുമാണ് കൈകാര്യം ചെയ്യുന്നത്.</div>
      </footer>
    </main>
  );
}
