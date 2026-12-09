import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Flag,
  Globe,
  LayoutDashboard,
  MapPin,
  Menu,
  ShieldCheck,
  Trophy,
  UserRound,
  Users,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import footballPhoto from "@/assets/sports/football.jpg.asset.json";
import cricketPhoto from "@/assets/sports/cricket.jpg.asset.json";
import basketballPhoto from "@/assets/sports/basketball.jpg.asset.json";
import volleyballPhoto from "@/assets/sports/volleyball.jpg.asset.json";
import badmintonPhoto from "@/assets/sports/badminton.jpg.asset.json";
import tennisPhoto from "@/assets/sports/tennis.jpg.asset.json";
import athleticsPhoto from "@/assets/sports/athletics.jpg.asset.json";
import tableTennisPhoto from "@/assets/sports/table-tennis.jpg.asset.json";
import { audienceBenefits, demoResults, demoStandings, managementFeatures, sports, workflowSteps } from "@/lib/varsityflow-data";
import { FAQSection, FixtureSection } from "@/components/varsityflow/interactive-sections";
import { DashboardShowcase, HeroDashboard, PortalPreview } from "@/components/varsityflow/dashboard-previews";
import { VarsityFlowBrand } from "@/components/varsityflow/brand";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Features", href: "#features" },
  { label: "Sports", href: "#sports" },
  { label: "Events", href: "#events" },
  { label: "Fixtures & Results", href: "#fixtures" },
  { label: "About", href: "#about" },
];

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`sticky top-0 z-50 border-b border-brand-paper/10 text-brand-paper transition-colors duration-300 ${isScrolled ? "bg-brand-navy/98 shadow-soft backdrop-blur-md" : "bg-brand-navy/90 backdrop-blur-sm"}`}>
      <div className="vf-container flex h-[68px] items-center justify-between gap-5">
        <VarsityFlowBrand />
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.label} href={item.href} className="text-[11px] font-medium text-brand-paper/70 transition-colors hover:text-brand-paper">{item.label}</a>)}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <a href="#student-experience" aria-label="Student Portal — preview only" className="px-2 py-2 text-[10px] font-medium text-brand-paper/65 transition-colors hover:text-brand-paper">Student Portal</a>
          <a href="#admin-experience" aria-label="Admin Login — preview only" className="px-2 py-2 text-[10px] font-medium text-brand-paper/65 transition-colors hover:text-brand-paper">Admin Login</a>
          <Button asChild size="sm" className="h-9 rounded-md px-4 text-[10px] font-semibold">
            <a href="#platform">Explore Platform <ArrowRight className="h-3.5 w-3.5" /></a>
          </Button>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-10 w-10 text-brand-paper hover:bg-brand-paper/10 hover:text-brand-paper xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      {menuOpen && (
        <nav className="absolute inset-x-0 top-full border-t border-brand-paper/10 bg-brand-navy px-5 pb-5 pt-3 shadow-dashboard lg:hidden" aria-label="Mobile navigation">
          <div className="vf-container grid gap-1">
            {navigation.map((item) => <a key={item.label} href={item.href} onClick={closeMenu} className="rounded-md px-3 py-2.5 text-sm font-medium text-brand-paper/75 transition-colors hover:bg-brand-paper/5 hover:text-brand-paper">{item.label}</a>)}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-brand-paper/10 pt-3">
              <a href="#student-experience" onClick={closeMenu} className="rounded-md border border-brand-paper/20 px-3 py-2.5 text-center text-[11px] font-medium text-brand-paper/75">Student Portal · Preview</a>
              <a href="#admin-experience" onClick={closeMenu} className="rounded-md border border-brand-paper/20 px-3 py-2.5 text-center text-[11px] font-medium text-brand-paper/75">Admin Login · Preview</a>
            </div>
            <Button asChild className="mt-2 h-10 justify-center text-xs">
              <a href="#platform" onClick={closeMenu}>Explore Platform <ArrowRight className="h-4 w-4" /></a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-brand-navy text-brand-paper">
      <div aria-hidden="true" className="vf-hero-grid pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div aria-hidden="true" className="vf-hero-glow pointer-events-none absolute -right-36 top-12 -z-10 h-[520px] w-[760px] opacity-80" />
      <div className="vf-container grid min-h-[min(760px,calc(100svh-68px))] items-center gap-10 py-14 sm:py-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-8 lg:py-16">
        <div className="vf-hero-enter relative z-10 max-w-[550px]">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-cyan"><span className="h-px w-7 bg-brand-cyan" /> University athletics, reimagined.</p>
          <h1 className="mt-6 font-display text-[2.85rem] font-semibold leading-[1.08] text-brand-paper sm:text-6xl xl:text-[4.35rem]">
            Every Game.<br />Every Team.<br /><span className="text-brand-lime">One Campus.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-brand-paper/65 sm:text-lg sm:leading-8">
            One connected platform to organize university sports, empower student athletes, coordinate tournaments, and bring every campus victory into the spotlight.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="h-12 gap-2 px-5 text-xs font-semibold">
              <a href="#platform">Explore the Platform <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 border-brand-paper/25 bg-transparent px-5 text-xs text-brand-paper hover:bg-brand-paper/10 hover:text-brand-paper">
              <a href="#how-it-works">Discover How It Works</a>
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-3 border-t border-brand-paper/15 pt-5">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-brand-navy bg-brand-lime text-[8px] font-semibold text-brand-navy">A</span>
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-brand-navy bg-brand-cyan text-[8px] font-semibold text-brand-navy">S</span>
              <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-brand-navy bg-brand-paper text-[8px] font-semibold text-brand-navy">C</span>
            </div>
            <p className="max-w-xs text-[10px] leading-5 text-brand-paper/60">Built for university administrators, student athletes, and campus communities.</p>
          </div>
        </div>
        <div className="vf-hero-enter-delayed relative px-1 pb-5 sm:px-5 sm:pb-7 lg:px-0">
          <div className="absolute -right-1 top-3 z-20 hidden -rotate-2 rounded-md border border-brand-paper/15 bg-brand-deep/95 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.13em] text-brand-lime shadow-soft sm:block">Live product preview <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-brand-lime" /></div>
          <HeroDashboard />
          <div className="pointer-events-none absolute bottom-0 right-1 z-20 hidden rounded-md border border-brand-paper/15 bg-brand-deep/95 px-3 py-2 text-[8px] font-medium text-brand-paper/70 shadow-soft sm:block">DEMO DATA · illustrative records</div>
        </div>
      </div>
      <div className="vf-container flex items-center justify-between gap-4 border-t border-brand-paper/10 py-4 text-[9px] text-brand-paper/40">
        <span>One connected campus sports ecosystem</span>
        <a href="#platform" className="inline-flex items-center gap-2 text-brand-paper/60 transition-colors hover:text-brand-paper">Scroll to explore <ChevronRight className="h-3 w-3 rotate-90" /></a>
      </div>
    </section>
  );
}

function CapabilityStrip() {
  const items = [
    { icon: LayoutDashboard, label: "One centralized platform" },
    { icon: ShieldCheck, label: "Smarter sports administration" },
    { icon: Users, label: "Connected student experience" },
    { icon: CalendarDays, label: "Transparent match information" },
  ];

  return (
    <section aria-label="VarsityFlow capabilities" className="border-b border-brand-line bg-white py-6">
      <div className="vf-container grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-4">
        {items.map(({ icon: Icon, label }) => <div key={label} className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-mist text-brand-ink"><Icon className="h-4 w-4" /></span><span className="max-w-[155px] text-[10px] font-semibold leading-4 text-brand-ink sm:text-[11px]">{label}</span></div>)}
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-muted">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl lg:text-[2.65rem]">{title}</h2>
      {description && <p className={`mt-4 text-sm leading-6 text-brand-muted sm:text-base sm:leading-7 ${centered ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{description}</p>}
    </div>
  );
}

function ProblemSolutionSection() {
  const before = ["Manual registrations", "Scattered student records", "Disorganized team management", "Confusing match schedules", "Attendance tracked separately", "Delayed announcements", "Difficult tournament coordination"];
  const after = ["Centralized student profiles", "Organized sports registrations", "Structured team management", "Unified match scheduling", "Digital attendance records", "Centralized announcements", "Connected tournament management"];

  return (
    <section className="bg-brand-paper py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeading eyebrow="The case for connection" title="University sports deserve better than spreadsheets." />
          <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">Managing university athletics across disconnected processes makes everyday coordination unnecessarily complicated. VarsityFlow brings those moving parts into one clear view.</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-brand-line bg-white p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-brand-line pb-4"><div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-muted">Before</p><h3 className="mt-1 font-display text-xl font-semibold text-brand-ink">The scattered way</h3></div><span className="grid h-9 w-9 place-items-center rounded-md bg-brand-mist text-brand-muted"><CircleHelp className="h-4 w-4" /></span></div>
            <ul className="mt-3 divide-y divide-brand-line/70">{before.map((item) => <li key={item} className="flex items-center gap-3 py-3 text-[11px] text-brand-muted"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-mist text-brand-muted"><X className="h-3 w-3" /></span>{item}</li>)}</ul>
          </div>
          <div className="relative overflow-hidden rounded-lg bg-brand-navy p-5 text-brand-paper sm:p-7">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-brand-paper/10" />
            <div className="relative flex items-center justify-between border-b border-brand-paper/15 pb-4"><div><p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-lime">After</p><h3 className="mt-1 font-display text-xl font-semibold">One connected view</h3></div><span className="grid h-9 w-9 place-items-center rounded-md bg-brand-lime text-brand-navy"><CheckCircle2 className="h-4 w-4" /></span></div>
            <ul className="relative mt-3 divide-y divide-brand-paper/10">{after.map((item) => <li key={item} className="flex items-center gap-3 py-3 text-[11px] text-brand-paper/80"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-lime/15 text-brand-lime"><Check className="h-3 w-3" /></span>{item}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function PortalSection() {
  const portals = [
    { id: "admin-experience", role: "admin" as const, label: "01 / ADMINISTRATORS", title: "Complete control of campus sports.", description: "Give university sports administrators the tools to organize athletes, manage teams, schedule events, coordinate venues, monitor attendance, and oversee every sporting activity.", action: "Explore Admin Experience" },
    { id: "student-experience", role: "student" as const, label: "02 / STUDENT ATHLETES", title: "A better experience for every athlete.", description: "Allow students to create athletic profiles, discover sports opportunities, register for activities, join teams, and follow their sporting journey.", action: "Explore Student Experience" },
    { id: "public-experience", role: "public" as const, label: "03 / CAMPUS COMMUNITY", title: "Bring campus sports to everyone.", description: "Present sports activities through accessible event information, match schedules, tournament updates, announcements, and published results.", action: "Explore Public Experience" },
  ];

  return (
    <section id="platform" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="vf-container">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Three connected portals" title="Three experiences. One connected sports ecosystem." />
          <p className="max-w-md pb-1 text-sm leading-6 text-brand-muted">Purpose-built views make it easier for every person to take part in the same campus sports story.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {portals.map((portal, index) => (
            <article id={portal.id} key={portal.id} className="scroll-mt-28 flex min-w-0 flex-col overflow-hidden rounded-lg border border-brand-line bg-brand-paper/60">
              <div className={`border-b border-brand-line p-3 ${index === 0 ? "bg-brand-mist" : index === 1 ? "bg-brand-cyan/10" : "bg-brand-lime/10"}`}><PortalPreview kind={portal.role} /></div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-muted">{portal.label}</p>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-brand-ink">{portal.title}</h3>
                <p className="mt-3 flex-1 text-[12px] leading-5 text-brand-muted">{portal.description}</p>
                <a href="#dashboard-showcase" className="mt-5 inline-flex w-fit items-center gap-2 text-[10px] font-semibold text-brand-ink transition-colors hover:text-brand-muted">{portal.action} <ArrowRight className="h-3.5 w-3.5" /></a>
                <p className="mt-2 text-[8px] text-brand-muted">Preview only · Sign-in is not enabled</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureSection() {
  const groups = [
    { title: "People & participation", detail: "Bring students, sports, and teams into focus.", icon: Users, features: managementFeatures.slice(0, 4), icons: [UserRound, Flag, Users, ClipboardCheck] },
    { title: "Competitions & operations", detail: "Coordinate the details that keep sport moving.", icon: CalendarDays, features: managementFeatures.slice(4, 8), icons: [CalendarDays, Trophy, CheckCircle2, MapPin] },
    { title: "Results & communication", detail: "Keep the campus informed and the picture clear.", icon: BarChart3, features: managementFeatures.slice(8, 12), icons: [Activity, Bell, BarChart3, Globe] },
  ];

  return (
    <section id="features" className="scroll-mt-24 bg-brand-mist/60 py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow="The platform" title="Everything your university sports department needs." />
          <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">A complete set of connected tools helps turn everyday coordination into a clearer, more organized experience.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {groups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <div key={group.title} className="rounded-lg border border-brand-line bg-white p-5 sm:p-6">
                <div className="flex items-start gap-3 border-b border-brand-line pb-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand-navy text-brand-lime"><GroupIcon className="h-4 w-4" /></span><div><h3 className="font-display text-sm font-semibold text-brand-ink">{group.title}</h3><p className="mt-1 text-[9px] leading-4 text-brand-muted">{group.detail}</p></div></div>
                <ul className="mt-2 divide-y divide-brand-line/70">
                  {group.features.map((feature, index) => {
                    const FeatureIcon = group.icons[index] ?? Activity;
                    return <li key={feature.number} className="flex items-start gap-3 py-3"><span className="mt-0.5 w-5 shrink-0 text-[8px] font-semibold text-brand-muted">{feature.number}</span><span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-brand-mist text-brand-ink"><FeatureIcon className="h-3.5 w-3.5" /></span><div><h4 className="text-[10px] font-semibold text-brand-ink">{feature.title}</h4><p className="mt-1 text-[9px] leading-4 text-brand-muted">{feature.description}</p></div></li>;
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const sportPhotoMap = {
  football: footballPhoto,
  cricket: cricketPhoto,
  basketball: basketballPhoto,
  volleyball: volleyballPhoto,
  badminton: badmintonPhoto,
  tennis: tennisPhoto,
  athletics: athleticsPhoto,
  "table-tennis": tableTennisPhoto,
};

function SportsSection() {
  return (
    <section id="sports" className="scroll-mt-24 bg-brand-paper py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow="Explore campus sports" title="Find your game. Represent your university." />
          <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">From a familiar team sport to an individual pursuit, give every student a clear place to start.</p>
        </div>
        <div className="mt-10 grid auto-rows-[150px] grid-cols-2 gap-2 sm:auto-rows-[175px] sm:gap-3 md:grid-cols-4 lg:auto-rows-[190px]">
          {sports.map((sport, index) => {
            const image = sportPhotoMap[sport.image];
            const layout = index === 0 ? "col-span-2 row-span-2" : index === 1 ? "col-span-2" : "";
            return (
              <a key={sport.name} href="#fixtures" aria-label={`Explore ${sport.name} fixtures`} className={`group relative isolate overflow-hidden rounded-lg bg-brand-navy ${layout}`}>
                <img src={image.url} alt={`${sport.name} on a university sports field`} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-brand-navy/5 transition-colors duration-300 group-hover:from-brand-navy/95" />
                <div className="flex h-full flex-col justify-between p-3.5 text-brand-paper sm:p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-md border border-brand-paper/30 bg-brand-navy/30 text-brand-lime backdrop-blur-sm"><span className="font-display text-xs font-semibold">{sport.name.slice(0, 1)}</span></span>
                  <div className="flex items-end justify-between gap-2"><div><h3 className="font-display text-sm font-semibold sm:text-base">{sport.name}</h3><p className="mt-1 max-w-[240px] text-[9px] leading-4 text-brand-paper/70">{sport.description}</p></div><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-paper/30 text-brand-paper transition-all group-hover:border-brand-lime group-hover:bg-brand-lime group-hover:text-brand-navy"><ArrowUpRight className="h-3.5 w-3.5" /></span></div>
                </div>
              </a>
            );
          })}
        </div>
        <p className="mt-3 text-[8px] text-brand-muted">Sports imagery is illustrative; available activities vary by university.</p>
      </div>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 overflow-hidden bg-brand-navy py-20 text-brand-paper sm:py-28">
      <div className="vf-container">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-cyan">How the platform works</p><h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.65rem]">From registration to championship.</h2></div>
          <p className="max-w-lg text-sm leading-6 text-brand-paper/60">A connected path makes it easier to follow the full season, from first interest to published results.</p>
        </div>
        <ol className="relative mt-12 grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
          <span aria-hidden="true" className="absolute left-5 top-6 hidden h-[calc(100%-3rem)] w-px bg-brand-paper/15 lg:block" />
          {workflowSteps.map((step, index) => (
            <li key={step.number} className={`relative border-t border-brand-paper/15 py-6 sm:px-5 ${index % 2 === 0 ? "sm:pr-8" : "sm:pl-8"} ${index < 3 ? "lg:border-b lg:border-t-0 lg:pb-8" : "lg:pt-8"}`}>
              <div className="flex items-start gap-4"><span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-brand-paper/20 bg-brand-navy font-display text-[10px] font-semibold text-brand-lime">{step.number}</span><div className="pt-1"><h3 className="font-display text-sm font-semibold">{step.title}</h3><p className="mt-2 max-w-xs text-[10px] leading-5 text-brand-paper/55">{step.description}</p></div></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DashboardSection() {
  return (
    <section id="dashboard-showcase" className="scroll-mt-24 bg-white py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          <SectionHeading eyebrow="A closer look" title="One platform. Three perspectives." />
          <p className="max-w-xl text-sm leading-6 text-brand-muted sm:text-base sm:leading-7">Switch between the administrator, student, and public experiences to see how each view brings campus sports together.</p>
        </div>
        <div className="mt-10"><DashboardShowcase /></div>
      </div>
    </section>
  );
}

function ResultsSection() {
  return (
    <section id="results" className="scroll-mt-24 bg-brand-mist/65 py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionHeading eyebrow="Results & leaderboard" title="Every result tells part of the story." />
          <div className="flex flex-wrap items-center justify-between gap-4"><p className="max-w-lg text-sm leading-6 text-brand-muted">Share competition outcomes, tournament progress, and team standings in one transparent place.</p><span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.11em] text-brand-muted"><ShieldCheck className="h-3.5 w-3.5 text-brand-cyan" /> Fictional sample records</span></div>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-lg bg-brand-navy text-brand-paper">
            <div className="flex items-center justify-between border-b border-brand-paper/15 px-5 py-4"><div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-lime">Recent results</p><h3 className="mt-1 font-display text-lg font-semibold">Final scores</h3></div><span className="rounded-full border border-brand-paper/20 px-2.5 py-1 text-[8px] text-brand-paper/65">DEMO DATA</span></div>
            <div className="divide-y divide-brand-paper/10">
              {demoResults.map((result) => (
                <div key={result.event} className="grid grid-cols-[1fr_auto] items-center gap-4 px-5 py-4 sm:grid-cols-[1fr_auto_auto]">
                  <div className="min-w-0"><p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-brand-paper/45">{result.sport} · {result.event}</p><div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px]"><span className="font-semibold text-brand-paper">{result.home}</span><span className="font-display font-semibold text-brand-lime">{result.homeScore} – {result.awayScore}</span><span className="text-brand-paper/60">{result.away}</span></div></div>
                  <span className="hidden rounded-full bg-brand-paper/10 px-2.5 py-1 text-[8px] font-medium text-brand-paper/65 sm:inline-flex">Final</span>
                  <span className="inline-flex items-center gap-1.5 text-[8px] font-semibold text-brand-lime"><Trophy className="h-3 w-3" />{result.winner}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-brand-paper/10 px-5 py-3 text-[8px] text-brand-paper/45">Illustrative scores only · not real university results</div>
          </div>
          <div className="rounded-lg border border-brand-line bg-white">
            <div className="flex items-center justify-between border-b border-brand-line px-5 py-4"><div><p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-muted">Campus Cup</p><h3 className="mt-1 font-display text-lg font-semibold text-brand-ink">Team standings</h3></div><Trophy className="h-4 w-4 text-brand-ink" /></div>
            <div className="grid grid-cols-[42px_1fr_54px_60px] gap-2 px-5 py-3 text-[8px] font-semibold uppercase tracking-[0.1em] text-brand-muted"><span>Rank</span><span>Team</span><span className="text-right">Played</span><span className="text-right">Points</span></div>
            <ol className="divide-y divide-brand-line/80">
              {demoStandings.map((team, index) => <li key={team.team} className="grid grid-cols-[42px_1fr_54px_60px] items-center gap-2 px-5 py-3 text-[10px]"><span className={`font-display text-xs font-semibold ${index === 0 ? "text-brand-ink" : "text-brand-muted"}`}>{team.position}</span><span className="flex min-w-0 items-center gap-2 font-semibold text-brand-ink"><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ${index === 0 ? "bg-brand-lime/55" : "bg-brand-mist"}`}><span className="font-display text-[9px]">{team.team.slice(0, 1)}</span></span><span className="truncate">{team.team}</span>{index === 0 && <span className="hidden rounded-full bg-brand-lime/40 px-1.5 py-0.5 text-[7px] font-semibold sm:inline">1st</span>}</span><span className="text-right text-brand-muted">{team.played}</span><span className="text-right font-semibold text-brand-ink">{team.points}</span></li>)}
            </ol>
            <div className="border-t border-brand-line px-5 py-3 text-[8px] text-brand-muted">Standings are fictional sample data for display.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const icons = [LayoutDashboard, UserRound, Globe];
  return (
    <section id="about" className="scroll-mt-24 bg-brand-paper py-20 sm:py-28">
      <div className="vf-container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Made for the campus" title="Built around the people who make campus sports happen." />
          <p className="max-w-md pb-1 text-sm leading-6 text-brand-muted">Different people, one shared home for university sports.</p>
        </div>
        <div className="mt-10 grid gap-0 border-y border-brand-line md:grid-cols-3">
          {audienceBenefits.map((group, index) => {
            const Icon = icons[index] ?? LayoutDashboard;
            return <article key={group.label} className={`py-6 md:px-6 md:py-8 ${index > 0 ? "border-t border-brand-line md:border-l md:border-t-0" : "md:pl-0"}`}><div className="flex items-center justify-between"><span className="text-[9px] font-semibold uppercase tracking-[0.13em] text-brand-muted">{group.label}</span><span className={`grid h-9 w-9 place-items-center rounded-md ${index === 0 ? "bg-brand-navy text-brand-lime" : index === 1 ? "bg-brand-cyan/30 text-brand-ink" : "bg-brand-lime/45 text-brand-ink"}`}><Icon className="h-4 w-4" /></span></div><h3 className="mt-5 max-w-sm font-display text-lg font-semibold leading-snug text-brand-ink">{group.title}</h3><p className="mt-3 min-h-[72px] max-w-sm text-[11px] leading-5 text-brand-muted">{group.description}</p><ul className="mt-4 space-y-2 border-t border-brand-line pt-4">{group.items.map((item) => <li key={item} className="flex items-center gap-2 text-[10px] font-medium text-brand-ink"><Check className="h-3.5 w-3.5 text-brand-cyan" />{item}</li>)}</ul></article>;
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section id="contact" className="scroll-mt-24 overflow-hidden bg-brand-deep py-20 text-brand-paper sm:py-28">
      <div className="vf-container relative">
        <div aria-hidden="true" className="absolute -right-24 -top-20 hidden h-72 w-72 rounded-full border border-brand-paper/10 lg:block"><span className="absolute inset-8 rounded-full border border-brand-paper/10" /><span className="absolute inset-16 rounded-full border border-brand-paper/10" /><span className="absolute inset-24 rounded-full bg-brand-lime/10" /></div>
        <div className="relative max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-cyan"><span className="h-px w-7 bg-brand-cyan" /> The next season starts here</p>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight sm:text-5xl">Ready to bring your campus sports together?</h2>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-brand-paper/65 sm:text-base sm:leading-7">One connected platform. Organized competitions. More connected athletes. A smarter future for university sports.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 px-5 text-xs font-semibold"><a href="#platform">Explore VarsityFlow <ArrowRight className="h-4 w-4" /></a></Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-brand-paper/25 bg-transparent px-5 text-xs text-brand-paper hover:bg-brand-paper/10 hover:text-brand-paper"><a href="#features">Discover the Features <ChevronRight className="h-4 w-4" /></a></Button>
          </div>
          <p className="mt-5 text-[9px] text-brand-paper/45">VarsityFlow is presented as a university sports platform concept. Demo screens use illustrative records.</p>
        </div>
      </div>
    </section>
  );
}

function SiteFooter() {
  const columns = [
    { title: "Product", links: [{ label: "Overview", href: "#platform" }, { label: "Features", href: "#features" }, { label: "Admin Dashboard", href: "#admin-experience" }, { label: "Student Dashboard", href: "#student-experience" }] },
    { title: "Sports", links: [{ label: "Available Sports", href: "#sports" }, { label: "Events", href: "#events" }, { label: "Fixtures", href: "#fixtures" }, { label: "Results", href: "#results" }] },
    { title: "Information", links: [{ label: "About VarsityFlow", href: "#about" }, { label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }] },
    { title: "Access", links: [{ label: "Student Portal · Preview", href: "#student-experience" }, { label: "Admin Login · Preview", href: "#admin-experience" }] },
  ];

  return (
    <footer className="bg-brand-navy text-brand-paper">
      <div className="vf-container grid gap-10 border-b border-brand-paper/15 py-12 md:grid-cols-[1.3fr_2fr] lg:py-14">
        <div className="max-w-sm"><VarsityFlowBrand /><p className="mt-4 text-[11px] leading-5 text-brand-paper/55">A connected digital platform for university sports operations, student athletes, teams, events, and campus communities.</p><p className="mt-4 text-[8px] text-brand-paper/40">Every Game. Every Team. One Campus.</p></div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((column) => <div key={column.title}><h3 className="text-[9px] font-semibold uppercase tracking-[0.13em] text-brand-paper/45">{column.title}</h3><ul className="mt-4 space-y-3">{column.links.map((link) => <li key={link.label}><a href={link.href} className="text-[10px] text-brand-paper/70 transition-colors hover:text-brand-lime">{link.label}</a></li>)}</ul></div>)}
        </div>
      </div>
      <div className="vf-container flex flex-col gap-2 py-4 text-[8px] text-brand-paper/40 sm:flex-row sm:items-center sm:justify-between"><span>© 2026 VarsityFlow · University sports, connected.</span><span>Concept experience · No live sign-in or institutional data</span></div>
    </footer>
  );
}

export function VarsityFlowPage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("has-reveal");
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-visible", "true");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal");
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-brand-paper text-brand-ink">
      <SiteHeader />
      <main>
        <HeroSection />
        <CapabilityStrip />
        <div data-reveal><ProblemSolutionSection /></div>
        <div data-reveal><PortalSection /></div>
        <div data-reveal><FeatureSection /></div>
        <div data-reveal><SportsSection /></div>
        <div data-reveal><WorkflowSection /></div>
        <div data-reveal><DashboardSection /></div>
        <div id="events" className="scroll-mt-24"><FixtureSection /></div>
        <div data-reveal><ResultsSection /></div>
        <div data-reveal><BenefitsSection /></div>
        <div data-reveal><FAQSection /></div>
        <div data-reveal><FinalCallToAction /></div>
      </main>
      <SiteFooter />
    </div>
  );
}