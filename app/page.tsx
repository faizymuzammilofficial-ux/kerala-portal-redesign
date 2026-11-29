'use client';

import { useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";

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
  { title: "നമ്മുടെ കേരളം", description: "വിവിധ ഇ-സേവനങ്ങൾ ലഭ്യമാകുന്നതിനായുള്ള ഏകജാലക സംവിധാനം", href: "https://nammudekeralam.kerala.gov.in/" },
  { title: "സേവനങ്ങൾ ഡാഷ്ബോർഡ്", description: "അപേക്ഷകൾ തീർപ്പാക്കുന്നതിലെ വകുപ്പുകളുടെ പ്രവർത്തനമികവ് അറിയാം", href: "https://dashboard.kerala.gov.in/" },
  { title: "കോവിഡ് ഡാഷ്ബോർഡ്", description: "കോവിഡ് 19 ആയി ബന്ധപ്പെട്ട സംസ്ഥാനത്തെ സമഗ്ര സ്ഥിതിവിവരക്കണക്ക്", href: "https://dashboard.kerala.gov.in/covid/index.php" },
  { title: "ഡോക്യുമെന്റ് പോർട്ടൽ", description: "സർക്കാർ ഉത്തരവ്, മന്ത്രി സഭ തീരുമാനങ്ങൾ, സർക്കുലർ, നോട്ടിഫിക്കേഷൻ തുടങ്ങിയ വിവരങ്ങൾക്ക്", href: "https://document.kerala.gov.in/" },
  { title: "നോട്ടീസ് ബോർഡ് പോർട്ടൽ", description: "ദർഘാസുകൾ, അച്ചടക്കനടപടികൾ, പ്രഖ്യാപനങ്ങൾ, അറിയിപ്പുകൾ തുടങ്ങിയ വിവരങ്ങൾക്ക്", href: "https://noticeboard.kerala.gov.in/" },
  { title: "സാമൂഹിക സന്നദ്ധ സേന", description: "സന്നദ്ധസേന പ്രവർത്തകരായി രജിസ്റ്റർ ചെയ്യുക, പ്രവർത്തനങ്ങളിൽ പങ്കാളിയാകുക.", href: "https://sannadhasena.kerala.gov.in/" },
  { title: "മലയാളം പഠിക്കാം", description: "ദൃശ്യ-ശ്രാവ്യ ഇന്ററാക്ടീവ്-ഗെയിം ടൂളുകളിലൂടെ മലയാളം പഠിക്കാം", href: "https://bhoomimalayalam.kerala.gov.in/" },
  { title: "പരാതി പരിഹാര പോർട്ടൽ", description: "മുഖ്യമന്ത്രിയുടെ പൊതുജന പരാതി പരിഹാര സംവിധാനം", href: "https://cmo.kerala.gov.in/" },
];

const initiatives = [
  { title: "പ്രിയദർശിനി ഓട്ടം തുടരുകയാണ്.", description: "സ്ത്രീ ശാക്തീകരണത്തിന്റെ പുതു പ്രതീക്ഷയായി, സ്ത്രീകളുടെ സാമൂഹിക-സാമ്പത്തിക മുന്നേറ്റത്തിന് കരുത്തായി." },
  { title: "അക്ഷയ @ 25", description: "ഡിജിറ്റൽ സാക്ഷരതയും പൗരകേന്ദ്രിത സേവനവിതരണവും ശക്തിപ്പെടുത്തിയ അക്ഷയയുടെ 25 വർഷങ്ങൾ." },
  { title: "സുസ്ഥിര വികസന ലക്ഷ്യങ്ങൾ", description: "സുസ്ഥിരവും ഉൾക്കൊള്ളുന്നതുമായ കേരളത്തിനായുള്ള സംസ്ഥാനത്തിന്റെ മുന്നേറ്റങ്ങൾ." },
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
  ["സൈബർ സുരക്ഷ", "#cyber-awareness"],
  ["ഇ-സേവനങ്ങൾ", "#portals"],
  ["ബന്ധപ്പെടുക", "#contact"],
];

const usefulLinks = [
  { title: "അവധി ദിനങ്ങൾ 2027", href: "https://document.kerala.gov.in/documents/notifications/notification1911202612%3A52%3A30.pdf" },
  { title: "അവശ്യ ഫോൺ നമ്പറുകൾ", href: "https://www.kerala.gov.in/subdetail/Njc3NjY5NTUuOTY=/MTk5NjIzNTkuMTI=" },
  { title: "മലയാളം ഫോണ്ട്", href: "https://www.kerala.gov.in/malayalamfont" },
  { title: "അവധി ദിനങ്ങൾ 2026", href: "https://www.kerala.gov.in/assets/public_uploads/public_holiday_2026.pdf" },
];

const governmentLinks = [
  ["കേരള സ്റ്റാർട്ടപ്പ് മിഷൻ", "https://startupmission.kerala.gov.in/"],
  ["ടെക്നോപാർക്ക്", "https://technopark.in/"],
  ["ഐ.ടി. മിഷൻ", "https://itmission.kerala.gov.in/"],
  ["കേരള ഐ.ടി.", "https://keralait.org/"],
  ["കേരള ഓപ്പൺ ഡാറ്റ", "https://kerala.data.gov.in/"],
  ["കേരള ജിയോ പോർട്ടൽ", "https://opensdi.kerala.gov.in/"],
];

const participationLinks = [
  ["ഡിസ്കഷൻ ഫോറം", "https://userinteraction.kerala.gov.in/"],
  ["അഭിപ്രായ വോട്ടെടുപ്പ്", "https://userinteraction.kerala.gov.in/"],
  ["പ്രതികരണം", "https://www.kerala.gov.in/feedback"],
  ["ഇ-പങ്കാളിത്തം", "https://www.kerala.gov.in/eparticipate"],
];

const tourismTopics = ["കേരളത്തെ അറിയൂ", "എത്തിച്ചേരാൻ ഉള്ള മാർഗങ്ങൾ", "പ്രധാന കേന്ദ്രങ്ങൾ", "എവിടെ പോകാം", "ഗാലറി", "സെന്ററുകൾ"];
const policies = ["പോര്‍ട്ടലിനെക്കുറിച്ച്", "ഹൈപ്പർലിങ്ക് നയം", "സ്വകാര്യതാ നയം", "നിരാകരണം", "പകർപ്പവകാശ നയം", "വ്യവസ്ഥകളും നിബന്ധനകളും", "സൈറ്റിൽ എന്താണ് പുതിയത്", "സഹായം", "പതിവ് ചോദ്യങ്ങൾ"];

function SectionTitle({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className="mb-7">
      {eyebrow && <p className="mb-2 text-base font-bold text-[#176B45]">{eyebrow}</p>}
      <h2 className="text-2xl font-bold leading-snug sm:text-3xl">{children}</h2>
    </div>
  );
}

function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className}>{children}<span className="sr-only"> (പുറത്തുള്ള ഔദ്യോഗിക സൈറ്റ്)</span></a>;
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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

  const searchItems = [
    { title: "Unofficial redesign concept · കേരള സർക്കാരിന്റെ ഔദ്യോഗിക വെബ്സൈറ്റ് അല്ല", description: "ഈ വെബ്സൈറ്റ് ഒരു അനൗദ്യോഗിക പുനർരൂപകൽപ്പന മാതൃകയാണ്", href: "#home" },
    { title: "ഭാഷ മലയാളം", description: "ഈ പേജ് മലയാളത്തിൽ മാത്രമാണ് ലഭ്യം", href: "#home" },
    ...navLinks.map(([title, href]) => ({ title, description: "വിഭാഗത്തിലേക്ക് പോകുക", href })),
    ...news.map((title) => ({ title, description: "പുതിയ വാർത്തകൾ", href: "#news" })),
    ...portals.map(({ title, description, href }) => ({ title, description, href })),
    ...initiatives.map(({ title, description }) => ({ title, description, href: "#initiatives" })),
    ...achievements.map((title) => ({ title, description: "കേരളത്തിന്റെ നേട്ടങ്ങൾ", href: "#achievements" })),
    ...usefulLinks.map(({ title, href }) => ({ title, description: "ഉപയോഗപ്രദമായ വിവരം", href })),
    ...governmentLinks.map(([title, href]) => ({ title, description: "സർക്കാർ വെബ്സൈറ്റ്", href })),
    ...participationLinks.map(([title, href]) => ({ title, description: "പൊതു പങ്കാളിത്തം", href })),
    ...tourismTopics.map((title) => ({ title, description: "കേരളം ടൂറിസം വിവരങ്ങൾ", href: "#tourism" })),
    ...policies.map((title) => ({ title, description: "പോർട്ടൽ വിവരങ്ങൾ", href: "#contact" })),
    ...slides.map(({ title, excerpt, date }) => ({ title, description: `${excerpt} ${date}`, href: "#kerala" })),
    { title: "ഗവർണർ ശ്രീ. ഓം പ്രകാശ് മാഥുർ", description: "കേരള സർക്കാർ", href: "#government" },
    { title: "മുഖ്യമന്ത്രി ശ്രീ വി. ഡി. സതീശൻ", description: "കേരള സർക്കാർ", href: "#government" },
    { title: "അക്ഷയ @ 25: ഇ-സാക്ഷരതയിൽ നിന്ന് ഡിജിറ്റൽ ഭരണനിർവഹണത്തിലേക്ക് കേരളത്തിന്റെ മുന്നേറ്റം", description: "കേരളത്തിന്റെ ഡിജിറ്റൽ സാക്ഷരതയ്ക്കും ഇ-ഗവേണൻസ് മുന്നേറ്റങ്ങൾക്കും അടിത്തറ പാകിയ അക്ഷയ പദ്ധതി. വിവരസാങ്കേതികവിദ്യയുടെ പ്രയോജനങ്ങൾ സമൂഹത്തിലെ എല്ലാ വിഭാഗം ജനങ്ങളിലേക്കും എത്തിക്കുക, ഡിജിറ്റൽ സാക്ഷരത വ്യാപിപ്പിക്കുക, സർക്കാർ സേവനങ്ങൾ കൂടുതൽ ലളിതമായും സുതാര്യമായും ലഭ്യമാക്കുക. ഡിജിറ്റൽ ഉൾക്കൊള്ളൽ, പൗരകേന്ദ്രിത സേവനവിതരണം, സാങ്കേതികവിദ്യാധിഷ്ഠിത ഭരണനിർവഹണം. അവസാനമായി അപ്ഡേറ്റ് ചെയ്തത് : 17-11-2026", href: "#featured-article" },
    { title: "ഇന്നത്തെ വാക്ക്: അംശകം", description: "അംശം, പങ്ക്, ഓഹരി, ഭാഗം; ഒരു നക്ഷത്ര ദിവസത്തിന്‍റെ നാലിലൊരു ഭാഗം; മുപ്പതു ദിവസം കൊണ്ടുള്ള ഒരു മാസത്തിലെ ഒരു ദിവസം; രാശിയുടെ ഒരു ഭാഗം", href: "#useful-info" },
    { title: "Stay Safe Online Campaign", description: "സൈബർ സുരക്ഷയും സൈബർ അവബോധവും പൊതുജനങ്ങൾക്കിടയിൽ പ്രചരിപ്പിക്കുന്നതിനുള്ള ക്യാമ്പെയ്ൻ", href: "#cyber-awareness" },
    { title: "ബന്ധപ്പെടുക", description: "വൃന്ദാവൻ ഗാർഡൻസ്, പട്ടം പി. ഒ. തിരുവനന്തപുരം - 695004; +91 471 2525444, 2525430", href: "#contact" },
    { title: "മൊബൈൽ ആപ്പുകൾ", description: "മൊബൈൽ അപ്പ്ലിക്കേഷനുകൾ ഡൗൺലോഡ് ചെയ്യുക", href: "https://www.kerala.gov.in/mobileapps" },
    { title: "നോട്ടിഫിക്കേഷൻ ലഭ്യമാക്കാം", description: "വെബ്പോർട്ടലിലെ വിവരങ്ങൾ നോട്ടിഫിക്കേഷൻ ലഭിക്കുന്നതിന് മൊബൈൽ നമ്പർ നൽകുക. ഈ പുനർരൂപകൽപ്പനയിൽ സബ്സ്ക്രിപ്ഷൻ സൗകര്യം ലഭ്യമല്ല.", href: "#contact" },
  ];
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const searchResults = normalizedQuery
    ? searchItems.filter(({ title, description }) => `${title} ${description}`.toLocaleLowerCase().includes(normalizedQuery))
    : [];

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    document.getElementById("search-results")?.scrollIntoView({ behavior, block: "nearest" });
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  return (
    <div id="home" className="min-h-screen bg-[#F8F6EF] text-[#17324D]">
      <div className="bg-[#17324D] px-4 py-2 text-center text-sm leading-6 text-white sm:text-base">
        Unofficial redesign concept · കേരള സർക്കാരിന്റെ ഔദ്യോഗിക വെബ്സൈറ്റ് അല്ല
      </div>
      <a href="#main-content" className="skip-link">ഉള്ളടക്കത്തിലേക്ക് പോകുക</a>

      <header className="border-b border-[#dce5dc] bg-[#F8F6EF]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-5 md:flex-row md:items-center md:justify-between md:py-5">
          <a href="#home" className="flex min-h-12 items-center gap-3" aria-label="കേരളം ഹോം">
            <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#176B45] text-xl font-bold text-white">കേ</span>
            <span><span className="block text-lg font-bold leading-tight">കേരളം</span><span className="text-sm text-[#587064]">ജനങ്ങൾ · പുരോഗതി · സമൃദ്ധി</span></span>
          </a>
          <div className="flex w-full flex-wrap items-center gap-3 md:w-auto md:justify-end">
            <p className="rounded-lg border border-[#dce5dc] bg-white px-3 py-2 text-sm" aria-label="നിലവിൽ മലയാളം മാത്രമാണ് ലഭ്യം">ഭാഷ: <strong>മലയാളം</strong></p>
            <form role="search" aria-label="ഈ പേജിൽ തിരയുക" onSubmit={handleSearchSubmit} className="flex min-w-0 flex-1 md:flex-none">
              <label htmlFor="site-search" className="sr-only">ഈ പേജിലെ ഉള്ളടക്കത്തിൽ തിരയുക</label>
              <input
                ref={searchInputRef}
                id="site-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-describedby="search-help"
                placeholder="ഈ പേജിൽ തിരയുക"
                className="min-w-0 flex-1 rounded-l-lg border border-[#dce5dc] bg-white px-3 py-2.5 text-base md:w-52 md:flex-none"
              />
              <button className="min-h-11 rounded-r-lg bg-[#176B45] px-4 py-2 font-semibold text-white transition hover:bg-[#125638]" type="submit">തിരയുക</button>
            </form>
            <p id="search-help" className="w-full text-sm text-[#52685D] md:sr-only">തിരയൽ ഈ പേജിലെ വാർത്തകൾ, സേവനങ്ങൾ, വിവരങ്ങൾ എന്നിവയിൽ മാത്രം.</p>
            <button
              ref={menuButtonRef}
              type="button"
              className="min-h-11 rounded-lg border border-[#176B45]/40 bg-white px-4 py-2 font-semibold text-[#176B45] md:hidden"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
            >
              {isMobileMenuOpen ? "മെനു അടയ്ക്കുക" : "മെനു"}
            </button>
          </div>
        </div>

        <nav aria-label="പ്രധാന നാവിഗേഷൻ" className="hidden border-t border-[#dce5dc] md:block">
          <ul className="mx-auto flex max-w-7xl flex-wrap gap-1 px-5 py-3 text-base font-medium">
            {navLinks.map(([label, href]) => <li key={href}><a href={href} className="inline-flex min-h-11 items-center rounded-full px-3 transition hover:bg-[#E3EEE7] hover:text-[#176B45]">{label}</a></li>)}
          </ul>
        </nav>
        <nav
          id="mobile-navigation"
          aria-label="മൊബൈൽ നാവിഗേഷൻ"
          onKeyDown={handleMenuKeyDown}
          hidden={!isMobileMenuOpen}
          className="border-t border-[#dce5dc] bg-white px-4 py-3 md:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {navLinks.map(([label, href]) => <li key={href}><a href={href} onClick={() => setIsMobileMenuOpen(false)} className="flex min-h-12 items-center rounded-lg px-4 font-medium transition hover:bg-[#E3EEE7] hover:text-[#176B45]">{label}</a></li>)}
          </ul>
        </nav>
      </header>

      {normalizedQuery && (
        <section id="search-results" aria-label="തിരയൽ ഫലങ്ങൾ" className="border-b border-[#dce5dc] bg-white px-4 py-6 sm:px-5">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">“{searchQuery.trim()}” എന്നതിനുള്ള ഈ പേജിലെ ഫലങ്ങൾ</h2>
              <button type="button" onClick={() => { setSearchQuery(""); searchInputRef.current?.focus(); }} className="min-h-11 rounded-lg px-3 font-semibold text-[#176B45] underline underline-offset-4">തിരയൽ മായ്ക്കുക</button>
            </div>
            {searchResults.length > 0 ? (
              <ul aria-live="polite" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {searchResults.map((result, index) => <li key={`${result.title}-${index}`}><a href={result.href} className="block h-full rounded-xl border border-[#dce5dc] p-4 transition hover:border-[#176B45] hover:bg-[#E3EEE7]"><span className="font-semibold">{result.title}</span><span className="mt-1 block text-base leading-7 text-[#52685D]">{result.description}</span></a></li>)}
              </ul>
            ) : (
              <p role="status" className="mt-4 rounded-xl bg-[#E3EEE7] p-4 leading-7">ഈ പേജിൽ “{searchQuery.trim()}” എന്നതിന് ഫലങ്ങളില്ല. മറ്റൊരു വാക്ക് ഉപയോഗിച്ച് തിരയുക.</p>
            )}
          </div>
        </section>
      )}

      <main id="main-content">
        <section id="kerala" aria-label="പ്രധാന വാർത്ത" className="bg-[#E3EEE7]">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-5 sm:py-12 md:grid-cols-[1.3fr_0.7fr] md:gap-10 md:py-16">
            <article aria-live="polite" aria-atomic="true" className="fade-up flex flex-col justify-center">
              <p className="mb-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-sm font-bold text-[#176B45]">{slide.label}</p>
              <h1 className="max-w-3xl text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">{slide.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-[#52685D] sm:mt-6 sm:text-lg">{slide.excerpt}</p>
              <p className="mt-4 text-base leading-7 text-[#52685D]">{slide.date}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
                <a href="#featured-article" className="inline-flex min-h-11 items-center rounded-full bg-[#176B45] px-5 py-3 font-semibold text-white transition hover:bg-[#125638]">കൂടുതൽ വായിക്കുക</a>
                <button type="button" onClick={() => moveSlide(-1)} aria-label="മുൻ വാർത്ത" className="grid h-11 w-11 place-items-center rounded-full border border-[#176B45]/40 bg-white text-lg transition hover:bg-[#176B45] hover:text-white">←</button>
                <button type="button" onClick={() => moveSlide(1)} aria-label="അടുത്ത വാർത്ത" className="grid h-11 w-11 place-items-center rounded-full border border-[#176B45]/40 bg-white text-lg transition hover:bg-[#176B45] hover:text-white">→</button>
                <span className="text-sm text-[#52685D]" aria-label={`വാർത്ത ${activeSlide + 1} / ${slides.length}`}>{activeSlide + 1} / {slides.length}</span>
              </div>
            </article>
            <aside className="fade-up fade-up-delay-1 rounded-[2rem] bg-[#176B45] p-6 text-white shadow-xl sm:p-8 md:p-10">
              <p className="text-base font-semibold text-[#F3D58A]">സർക്കാർ</p>
              <h2 className="mt-3 text-2xl font-bold leading-snug">കേരളത്തിന്റെ ഭരണനേതൃത്വം</h2>
              <p className="mt-4 text-base leading-7 text-white/90">കേരളത്തിന്റെ ജനാധിപത്യ സ്ഥാപനങ്ങളെയും ഭരണനേതൃത്വത്തെയും പരിചയപ്പെടാം.</p>
              <a href="#government" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 py-3 font-semibold text-[#176B45] transition hover:bg-[#F8F6EF]">സർക്കാർ വിഭാഗം കാണുക</a>
            </aside>
          </div>
        </section>

        <section id="government" className="mx-auto max-w-7xl px-4 py-12 sm:px-5 md:py-16">
          <SectionTitle eyebrow="കേരള സർക്കാർ">സർക്കാർ</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {[["ഗവർണർ", "ശ്രീ. ഓം പ്രകാശ് മാഥുർ", "ഭരണഘടനാപരമായ തലവൻ"], ["മുഖ്യമന്ത്രി", "ശ്രീ വി. ഡി. സതീശൻ", "കേരളത്തിന്റെ മുഖ്യമന്ത്രി"]].map(([title, name, detail], index) => (
              <article key={title} className={`fade-up ${index ? "fade-up-delay-1" : ""} flex items-center gap-4 rounded-2xl border border-[#dce5dc] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:gap-5 sm:p-6`}>
                <div aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#E3EEE7] text-xl font-bold text-[#176B45] sm:h-16 sm:w-16 sm:text-2xl">{index === 0 ? "ഗ" : "മു"}</div>
                <div><p className="text-base font-semibold text-[#176B45]">{title}</p><h3 className="mt-1 text-lg font-bold leading-snug sm:text-xl">{name}</h3><p className="mt-2 text-base leading-7 text-[#52685D]">{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section id="featured-article" className="bg-white py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-5 md:grid-cols-[0.35fr_0.65fr] md:gap-8">
            <div className="rounded-3xl bg-[#D6A84B]/20 p-6 sm:p-8"><p className="text-sm font-bold tracking-wide text-[#176B45]">ആനുകാലികം</p><p aria-hidden="true" className="mt-3 text-5xl font-bold text-[#176B45] sm:mt-4">25</p><p className="mt-2 text-lg font-bold">അക്ഷയയുടെ വർഷങ്ങൾ</p></div>
            <article className="fade-up">
              <h2 className="text-2xl font-bold leading-snug sm:text-3xl">അക്ഷയ @ 25: ഇ-സാക്ഷരതയിൽ നിന്ന് ഡിജിറ്റൽ ഭരണനിർവഹണത്തിലേക്ക് കേരളത്തിന്റെ മുന്നേറ്റം</h2>
              <p className="mt-4 text-base leading-8 text-[#344F42] sm:mt-5">കേരളത്തിന്റെ ഡിജിറ്റൽ സാക്ഷരതയ്ക്കും ഇ-ഗവേണൻസ് മുന്നേറ്റങ്ങൾക്കും അടിത്തറ പാകിയ അക്ഷയ പദ്ധതി 25-ാം വർഷത്തിലേക്ക് പ്രവേശിക്കുന്നു. വിവരസാങ്കേതികവിദ്യയുടെ പ്രയോജനങ്ങൾ സമൂഹത്തിലെ എല്ലാ വിഭാഗം ജനങ്ങളിലേക്കും എത്തിക്കുക, ഡിജിറ്റൽ സാക്ഷരത വ്യാപിപ്പിക്കുക, സർക്കാർ സേവനങ്ങൾ കൂടുതൽ ലളിതമായും സുതാര്യമായും ജനങ്ങൾക്ക് ലഭ്യമാക്കുക എന്നീ ലക്ഷ്യങ്ങളോടെ ആരംഭിച്ച പദ്ധതി, ഇന്ന് സംസ്ഥാനത്തിന്റെ ഇ-ഗവേണൻസ് സംവിധാനത്തിലെ പ്രധാന സേവനശൃംഖലയായി വളർന്നിരിക്കുന്നു.</p>
              <p className="mt-4 text-base leading-8 text-[#344F42]">ഡിജിറ്റൽ ഉൾക്കൊള്ളൽ ഉറപ്പാക്കുന്നതിലും പൗരകേന്ദ്രിത സേവനവിതരണം ശക്തിപ്പെടുത്തുന്നതിലും സാങ്കേതികവിദ്യാധിഷ്ഠിത ഭരണനിർവഹണത്തിന് പിന്തുണ നൽകുന്നതിലും അക്ഷയയുടെ 25 വർഷത്തെ പ്രവർത്തനം നിർണായക പങ്കുവഹിക്കുന്നു.</p>
              <p className="mt-5 text-base leading-7 text-[#52685D]">അവസാനമായി അപ്ഡേറ്റ് ചെയ്തത് : 17-11-2026</p>
            </article>
          </div>
        </section>

        <section id="news" className="mx-auto max-w-7xl px-4 py-12 sm:px-5 md:py-16">
          <SectionTitle eyebrow="ആനുകാലികം">പുതിയ വാർത്തകൾ</SectionTitle>
          <ul className="grid gap-3 md:grid-cols-2">
            {news.map((item) => <li key={item} className="flex items-start gap-3 rounded-xl border border-[#dce5dc] bg-white p-4 sm:p-5"><span aria-hidden="true" className="mt-1 text-lg text-[#176B45]">•</span><span className="text-base font-semibold leading-7">{item}</span></li>)}
          </ul>
        </section>

        <section id="useful-info" className="bg-[#E3EEE7] py-12 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-5 md:grid-cols-[0.8fr_1.2fr]">
            <div><p className="text-sm font-bold tracking-wide text-[#176B45]">ഇന്നത്തെ വാക്ക്</p><h2 className="mt-3 text-3xl font-bold">അംശകം</h2><p className="mt-3 text-base leading-8 text-[#344F42]">അംശം, പങ്ക്, ഓഹരി, ഭാഗം; ഒരു നക്ഷത്ര ദിവസത്തിന്‍റെ നാലിലൊരു ഭാഗം; മുപ്പതു ദിവസം കൊണ്ടുള്ള ഒരു മാസത്തിലെ ഒരു ദിവസം; രാശിയുടെ ഒരു ഭാഗം</p><div id="cyber-awareness" className="mt-8 rounded-2xl border border-[#176B45]/15 bg-white p-5"><h3 className="text-lg font-bold">സൈബർ സുരക്ഷ</h3><p className="mt-2 text-base leading-7 text-[#344F42]">സൈബർ സുരക്ഷയും സൈബർ അവബോധവും പൊതുജനങ്ങൾക്കിടയിൽ പ്രചരിപ്പിക്കുന്നതിന് ‘Stay Safe Online Campaign’.</p></div></div>
            <div><SectionTitle eyebrow="ഉപയോഗപ്രദമായ വിവരങ്ങൾ">സേവന വിവരങ്ങൾ</SectionTitle><ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">{usefulLinks.map(({ title, href }) => <li key={title}><ExternalLink href={href} className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-white p-4 font-semibold transition hover:-translate-y-0.5 hover:shadow-md"><span>{title}</span><span aria-hidden="true" className="text-[#176B45]">↗</span></ExternalLink></li>)}</ul></div>
          </div>
        </section>

        <section id="initiatives" className="mx-auto max-w-7xl px-4 py-12 sm:px-5 md:py-16">
          <SectionTitle eyebrow="പദ്ധതികൾ">ഇനിഷ്യേറ്റിവ്സ്</SectionTitle>
          <div className="grid gap-4 md:grid-cols-3">{initiatives.map(({ title, description }, index) => <article key={title} className={`fade-up ${index ? "fade-up-delay-1" : ""} h-full rounded-2xl border border-[#dce5dc] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-6`}><span className="text-sm font-bold text-[#176B45]">0{index + 1} / സംരംഭം</span><h3 className="mt-4 text-xl font-bold leading-snug">{title}</h3><p className="mt-3 text-base leading-7 text-[#344F42]">{description}</p></article>)}</div>
        </section>

        <section id="portals" className="bg-[#17324D] py-12 text-white sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-5">
            <SectionTitle eyebrow="ഓൺലൈൻ സേവനങ്ങൾ">നമ്മുടെ കേരളം</SectionTitle>
            <p className="-mt-3 mb-7 max-w-2xl text-base leading-7 text-white/90 sm:mb-8">സർക്കാർ സേവനങ്ങളിലേക്കും വിവരങ്ങളിലേക്കും ഒരൊറ്റ ഇടത്തിൽ നിന്ന് പ്രവേശിക്കാം.</p>
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">{portals.map(({ title, description }, index) => <li key={title}><ExternalLink href={portals[index].href} className="fade-up block h-full rounded-2xl border border-white/20 bg-white/5 p-5 transition hover:-translate-y-1 hover:bg-white/10"><span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-xl bg-[#D6A84B] font-bold text-[#17324D]">{String(index + 1).padStart(2, "0")}</span><span className="mt-4 block text-lg font-bold leading-snug">{title}</span><span className="mt-2 block text-base leading-7 text-white/90">{description}</span><span className="mt-5 block text-sm font-semibold text-[#F3D58A]">ഔദ്യോഗിക പോർട്ടൽ സന്ദർശിക്കുക ↗</span></ExternalLink></li>)}</ul>
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl px-4 py-12 sm:px-5 md:py-16">
          <SectionTitle eyebrow="കേരളത്തിന്റെ മുന്നേറ്റങ്ങൾ">നേട്ടങ്ങൾ</SectionTitle>
          <ul className="grid gap-4 md:grid-cols-3">{achievements.map((item) => <li key={item} className="h-full rounded-2xl border border-[#dce5dc] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg sm:p-6"><span aria-hidden="true" className="text-2xl text-[#9A6A00]">✦</span><p className="mt-4 text-base font-bold leading-7">{item}</p></li>)}</ul>
        </section>

        <section id="tourism" className="bg-[#E3EEE7] py-12 sm:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-5 md:flex-row md:items-center md:justify-between">
            <div><p className="text-sm font-bold tracking-wide text-[#176B45]">ദൈവത്തിന്റെ സ്വന്തം നാട്</p><h2 className="mt-2 text-3xl font-bold">കേരളം ടൂറിസം</h2></div>
            <ul aria-label="ടൂറിസം വിഭാഗങ്ങൾ" className="flex flex-wrap gap-2">{tourismTopics.map((item) => <li key={item} className="rounded-full border border-[#176B45]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#17324D]">{item}</li>)}</ul>
          </div>
        </section>

        <section id="government-links" className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-5 md:grid-cols-2 md:py-16">
          <div><SectionTitle eyebrow="ഓൺലൈൻ സാന്നിധ്യം">സർക്കാർ ലിങ്കുകൾ</SectionTitle><ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">{governmentLinks.map(([title, href]) => <li key={title}><ExternalLink href={href} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#dce5dc] bg-white p-4 font-semibold transition hover:border-[#176B45] hover:text-[#176B45]"><span>{title}</span><span aria-hidden="true">↗</span></ExternalLink></li>)}</ul></div>
          <div><SectionTitle eyebrow="പൊതു പങ്കാളിത്തം">ഇ-പങ്കാളിത്തം</SectionTitle><ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">{participationLinks.map(([title, href]) => <li key={title}><ExternalLink href={href} className="flex min-h-14 items-center justify-between gap-3 rounded-xl bg-[#E3EEE7] p-4 font-semibold transition hover:bg-[#176B45] hover:text-white"><span>{title}</span><span aria-hidden="true">↗</span></ExternalLink></li>)}</ul></div>
        </section>
      </main>

      <footer id="contact" className="bg-[#17324D] text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-5 sm:py-12 md:grid-cols-2 lg:grid-cols-4">
          <div><h2 className="text-xl font-bold">ബന്ധപ്പെടുക</h2><address className="mt-4 not-italic text-base leading-7 text-white/90">സാങ്കേതിക,<br />വൃന്ദാവൻ ഗാർഡൻസ്<br />പട്ടം പി. ഒ. തിരുവനന്തപുരം - 695004<br /><a href="tel:+914712525444" className="underline decoration-white/50 underline-offset-4">+91 471 2525444</a>, <a href="tel:+914712525430" className="underline decoration-white/50 underline-offset-4">2525430</a></address></div>
          <div><h2 className="text-xl font-bold">മൊബൈൽ ആപ്പുകൾ</h2><ExternalLink href="https://www.kerala.gov.in/mobileapps" className="mt-4 inline-flex min-h-11 items-center text-[#F3D58A] underline underline-offset-4">മൊബൈൽ അപ്പ്ലിക്കേഷനുകൾ ഡൗൺലോഡ് ചെയ്യുക ↗</ExternalLink><h3 className="mt-7 font-bold">നോട്ടിഫിക്കേഷൻ ലഭ്യമാക്കാം</h3><p className="mt-2 text-base leading-7 text-white/90">വെബ്പോർട്ടലിലെ വിവരങ്ങൾ നോട്ടിഫിക്കേഷൻ ലഭിക്കുന്നതിന് മൊബൈൽ നമ്പർ നൽകുക. ഈ പുനർരൂപകൽപ്പനയിൽ സബ്സ്ക്രിപ്ഷൻ സൗകര്യം ലഭ്യമല്ല.</p></div>
          <div><h2 className="text-xl font-bold">സർക്കാർ ലിങ്കുകൾ</h2><ul className="mt-4 space-y-2 text-base leading-7 text-white/90">{governmentLinks.map(([title, href]) => <li key={title}><ExternalLink href={href} className="underline decoration-white/30 underline-offset-4 hover:text-[#F3D58A]">{title}</ExternalLink></li>)}</ul></div>
          <div><h2 className="text-xl font-bold">വിവരങ്ങൾ</h2><ul className="mt-4 space-y-2 text-base leading-7 text-white/90">{policies.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <div className="border-t border-white/20 px-4 py-6 text-center text-base leading-7 text-white/90 sm:px-5">Unofficial redesign concept · കേരള സർക്കാരിന്റെ ഔദ്യോഗിക വെബ് പോർട്ടൽ അല്ല<br />കേരള സംസ്ഥാന ഐടി മിഷന്റെ ഉടമസ്ഥതയിലുള്ള പോർട്ടലിന്റെ രൂപകൽപ്പന സി-ഡിറ്റും ഉള്ളടക്കം വിവര പൊതുജന സമ്പർക്ക വകുപ്പുമാണ് കൈകാര്യം ചെയ്യുന്നത്.</div>
      </footer>
    </div>
  );
}
