import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  LayoutDashboard,
  MapPin,
  MoreHorizontal,
  Search,
  ShieldCheck,
  Trophy,
  Users,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";

type DashboardRole = "admin" | "student" | "public";

const roleLabels: Record<DashboardRole, string> = {
  admin: "Admin overview",
  student: "Student dashboard",
  public: "Public sports portal",
};

function DemoLabel({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] ${
        light ? "text-brand-lime" : "text-brand-muted"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-brand-lime" : "bg-brand-cyan"}`} />
      Demo data
    </span>
  );
}

function TeamBadge({ name, tone = "lime" }: { name: string; tone?: "lime" | "cyan" | "navy" }) {
  const toneClass = {
    lime: "bg-brand-lime text-brand-navy",
    cyan: "bg-brand-cyan text-brand-navy",
    navy: "bg-brand-deep text-brand-paper",
  }[tone];

  return (
    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${toneClass}`} aria-hidden="true">
      <span className="font-display text-xs font-bold">{name.slice(0, 1)}</span>
    </span>
  );
}

function DashboardSidebar({ compact = false }: { compact?: boolean }) {
  const links = [
    { icon: LayoutDashboard, label: "Overview", active: true },
    { icon: Users, label: "Students" },
    { icon: Trophy, label: "Sports & teams" },
    { icon: CalendarDays, label: "Fixtures" },
    { icon: Activity, label: "Attendance" },
  ];

  return (
    <aside className={`flex shrink-0 flex-col bg-brand-navy text-brand-paper ${compact ? "w-[104px]" : "w-[136px]"}`}>
      <div className="flex items-center gap-2 border-b border-brand-paper/10 px-3 py-4">
        <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-lime text-brand-navy">
          <Trophy className="h-3.5 w-3.5" />
        </span>
        {!compact && <span className="font-display text-[10px] font-semibold tracking-wide">VARSITYFLOW</span>}
      </div>
      <div className="space-y-1 px-2 py-4">
        {links.map(({ icon: Icon, label, active }) => (
          <div
            key={label}
            className={`flex min-h-8 items-center gap-2 rounded-md px-2 text-[9px] font-medium ${
              active ? "bg-brand-paper/10 text-brand-lime" : "text-brand-paper/55"
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" />
            {!compact && <span className="truncate">{label}</span>}
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-brand-paper/10 px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-cyan/20 text-brand-cyan">
            <UserRound className="h-3 w-3" />
          </span>
          {!compact && <span className="text-[9px] text-brand-paper/70">Sports office</span>}
        </div>
      </div>
    </aside>
  );
}

function MiniBars({ student = false }: { student?: boolean }) {
  const heights = student
    ? ["h-6", "h-9", "h-7", "h-11", "h-8", "h-12", "h-10"]
    : ["h-8", "h-11", "h-7", "h-12", "h-9", "h-14", "h-10"];

  return (
    <div className="flex h-20 items-end gap-2" role="img" aria-label="Illustrative weekly sports activity chart">
      {heights.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className={`flex-1 rounded-t-sm ${index === 5 ? "bg-brand-lime" : "bg-brand-cyan/70"} ${height}`}
        />
      ))}
    </div>
  );
}

function MetricTile({
  label,
  value,
  change,
  icon: Icon,
}: {
  label: string;
  value: string;
  change: string;
  icon: typeof Users;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-brand-line/80 bg-white p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[9px] font-medium text-brand-muted">{label}</span>
        <Icon className="h-3.5 w-3.5 shrink-0 text-brand-muted" />
      </div>
      <div className="mt-2 flex items-end justify-between gap-1">
        <span className="font-display text-lg font-semibold leading-none text-brand-ink">{value}</span>
        <span className="whitespace-nowrap text-[8px] font-semibold text-emerald-700">{change}</span>
      </div>
    </div>
  );
}

function MatchPreview() {
  return (
    <div className="overflow-hidden rounded-lg border border-brand-line bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-brand-line px-3 py-2.5">
        <div>
          <p className="text-[8px] font-semibold uppercase tracking-[0.11em] text-brand-muted">University Championship</p>
          <p className="mt-0.5 text-[10px] font-semibold text-brand-ink">Football · Upcoming match</p>
        </div>
        <span className="rounded-full bg-brand-lime/40 px-2 py-1 text-[8px] font-semibold text-brand-ink">02 days</span>
      </div>
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <TeamBadge name="Falcons" />
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold text-brand-ink">Falcons FC</p>
            <p className="text-[8px] text-brand-muted">Home team</p>
          </div>
        </div>
        <span className="font-display text-[9px] font-semibold text-brand-muted">VS</span>
        <div className="flex min-w-0 items-center gap-2">
          <div className="min-w-0 text-right">
            <p className="truncate text-[10px] font-semibold text-brand-ink">Tigers FC</p>
            <p className="text-[8px] text-brand-muted">Away team</p>
          </div>
          <TeamBadge name="Tigers" tone="cyan" />
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-line bg-brand-mist/60 px-3 py-2 text-[8px] text-brand-muted">
        <span className="inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" />12 Dec · 3:30 PM</span>
        <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />North Field</span>
      </div>
    </div>
  );
}

export function HeroDashboard() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <div className="pointer-events-none absolute -inset-x-5 -inset-y-8 rounded-[2rem] bg-brand-cyan/10 blur-3xl" />
      <div className="relative flex min-h-[420px] overflow-hidden rounded-xl border border-white/15 bg-white shadow-dashboard sm:min-h-[470px]">
        <div className="hidden sm:flex">
          <DashboardSidebar compact />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3 border-b border-brand-line px-4 py-3">
            <div className="flex items-center gap-2 text-brand-muted">
              <Search className="h-3.5 w-3.5" />
              <span className="text-[9px]">Search sports, teams, fixtures...</span>
            </div>
            <div className="flex items-center gap-3">
              <Bell className="h-3.5 w-3.5 text-brand-muted" />
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-mist text-[8px] font-semibold text-brand-ink">SA</span>
            </div>
          </div>
          <div className="space-y-3 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <DemoLabel />
                <h2 className="mt-1 font-display text-base font-semibold text-brand-ink sm:text-lg">Sports overview</h2>
                <p className="text-[9px] text-brand-muted">Campus activity at a glance</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md border border-brand-line px-2 py-1.5 text-[8px] font-medium text-brand-ink">
                <CalendarDays className="h-3 w-3" /> This week <ChevronRight className="h-3 w-3" />
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <MetricTile label="Athletes" value="1,248" change="+8.4%" icon={Users} />
              <MetricTile label="Active sports" value="18" change="+2 this term" icon={Activity} />
              <MetricTile label="Matches" value="24" change="6 this week" icon={CalendarDays} />
              <MetricTile label="Attendance" value="88%" change="+4.2%" icon={CheckCircle2} />
            </div>
            <div className="grid gap-2 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-lg border border-brand-line bg-white p-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-semibold text-brand-ink">Participation overview</p>
                    <p className="text-[8px] text-brand-muted">Registrations · last 7 days</p>
                  </div>
                  <MoreHorizontal className="h-4 w-4 text-brand-muted" />
                </div>
                <div className="mt-2"><MiniBars /></div>
                <div className="mt-1 flex justify-between text-[7px] text-brand-muted"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
              </div>
              <div className="rounded-lg border border-brand-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold text-brand-ink">Recent registrations</p>
                  <ArrowUpRight className="h-3.5 w-3.5 text-brand-muted" />
                </div>
                <div className="mt-2 space-y-2.5">
                  {[
                    { initials: "AM", name: "Amna Malik", sport: "Basketball", tone: "bg-brand-cyan/30" },
                    { initials: "ZH", name: "Zain Hassan", sport: "Football", tone: "bg-brand-lime/50" },
                    { initials: "FA", name: "Fatima Ali", sport: "Athletics", tone: "bg-brand-mist" },
                  ].map((student) => (
                    <div key={student.initials} className="flex items-center gap-2">
                      <span className={`grid h-6 w-6 place-items-center rounded-full text-[7px] font-semibold text-brand-ink ${student.tone}`}>{student.initials}</span>
                      <span className="min-w-0 flex-1 truncate text-[8px] font-medium text-brand-ink">{student.name}</span>
                      <span className="text-[7px] text-brand-muted">{student.sport}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <MatchPreview />
            <p className="text-right text-[7px] text-brand-muted">Illustrative records only · Demo data</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-lg border border-brand-line bg-white px-3 py-2.5 shadow-soft sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-md bg-brand-lime/45 text-brand-ink"><ShieldCheck className="h-4 w-4" /></span>
        <div><p className="text-[9px] font-semibold text-brand-ink">One connected view</p><p className="text-[8px] text-brand-muted">Teams · events · people</p></div>
      </div>
    </div>
  );
}

export function PortalPreview({ kind }: { kind: DashboardRole }) {
  if (kind === "admin") {
    return (
      <div className="overflow-hidden rounded-lg border border-brand-line bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-brand-line px-3 py-2">
          <span className="text-[9px] font-semibold text-brand-ink">Admin workspace</span><DemoLabel />
        </div>
        <div className="flex min-h-[186px]">
          <div className="hidden w-[72px] shrink-0 flex-col gap-2 bg-brand-navy p-2.5 sm:flex">
            {[LayoutDashboard, Users, Trophy, CalendarDays, MapPin, Bell].map((Icon, index) => <span key={index} className={`grid h-6 w-6 place-items-center rounded-md ${index === 0 ? "bg-brand-lime text-brand-navy" : "text-brand-paper/55"}`}><Icon className="h-3 w-3" /></span>)}
          </div>
          <div className="min-w-0 flex-1 p-3">
            <div className="flex items-start justify-between gap-2">
              <div><p className="font-display text-xs font-semibold text-brand-ink">Good morning, Ayesha</p><p className="mt-0.5 text-[8px] text-brand-muted">Here is your sports activity</p></div>
              <span className="rounded-full bg-brand-lime/40 px-2 py-1 text-[7px] font-semibold text-brand-ink">Fall term</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[{ label: "Registrations", value: "1,248" }, { label: "Active teams", value: "18" }, { label: "This week", value: "06" }].map((item) => <div key={item.label} className="rounded-md border border-brand-line p-2"><p className="text-[7px] text-brand-muted">{item.label}</p><p className="mt-1 font-display text-sm font-semibold text-brand-ink">{item.value}</p></div>)}
            </div>
            <div className="mt-2 flex items-center justify-between rounded-md bg-brand-mist/70 p-2.5">
              <div><p className="text-[8px] font-semibold text-brand-ink">Upcoming fixtures</p><p className="mt-0.5 text-[7px] text-brand-muted">Football · 12 Dec · North Field</p></div>
              <ChevronRight className="h-3.5 w-3.5 text-brand-muted" />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5 text-[7px] text-brand-muted"><span>Sports</span><span>·</span><span>Teams</span><span>·</span><span>Venues</span><span>·</span><span>Attendance</span><span>·</span><span>Announcements</span></div>
          </div>
        </div>
      </div>
    );
  }

  if (kind === "student") {
    return (
      <div className="overflow-hidden rounded-lg border border-brand-line bg-white shadow-soft">
        <div className="flex items-center justify-between border-b border-brand-line px-3 py-2">
          <span className="text-[9px] font-semibold text-brand-ink">My sports</span><DemoLabel />
        </div>
        <div className="grid gap-2 p-3 sm:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-md bg-brand-navy p-3 text-brand-paper">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-cyan/25 text-brand-cyan"><UserRound className="h-3.5 w-3.5" /></span>
            <p className="mt-2 text-[9px] font-semibold">Sara Ahmed</p><p className="text-[7px] text-brand-paper/55">Student athlete</p>
            <div className="mt-3 border-t border-brand-paper/15 pt-2 text-[7px] leading-4 text-brand-paper/70">Profile complete <span className="float-right text-brand-lime">92%</span></div>
          </div>
          <div className="space-y-2">
            <div className="rounded-md border border-brand-line p-2.5"><p className="text-[8px] font-semibold text-brand-ink">Registered sports</p><div className="mt-2 flex flex-wrap gap-1"><span className="rounded-full bg-brand-lime/40 px-2 py-1 text-[7px] font-medium text-brand-ink">Basketball</span><span className="rounded-full bg-brand-cyan/30 px-2 py-1 text-[7px] font-medium text-brand-ink">Athletics</span></div></div>
            <div className="flex items-center gap-2 rounded-md border border-brand-line p-2.5"><TeamBadge name="Hawks" tone="cyan" /><div className="min-w-0 flex-1"><p className="text-[8px] font-semibold text-brand-ink">North Hawks</p><p className="text-[7px] text-brand-muted">Next match · 16 Dec</p></div><ChevronRight className="h-3 w-3 text-brand-muted" /></div>
            <div className="flex items-center justify-between text-[7px] text-brand-muted"><span>Activity history</span><span className="font-semibold text-brand-ink">12 events</span></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-brand-line bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-brand-line px-3 py-2">
        <span className="text-[9px] font-semibold text-brand-ink">Campus sports · Public view</span><DemoLabel />
      </div>
      <div className="grid min-h-[186px] gap-3 p-3 sm:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-between rounded-md bg-brand-navy p-3 text-brand-paper">
          <div className="flex items-center justify-between gap-2"><span className="text-[7px] font-semibold uppercase tracking-[0.12em] text-brand-lime">Featured tournament</span><Trophy className="h-4 w-4 text-brand-lime" /></div>
          <div><p className="font-display text-base font-semibold">Campus Cup</p><p className="mt-1 text-[8px] text-brand-paper/60">Football · Quarter-finals</p></div>
          <div className="flex items-center justify-between border-t border-brand-paper/15 pt-2 text-[7px] text-brand-paper/70"><span>Next match</span><span>12 Dec · North Field</span></div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[8px] font-semibold text-brand-ink"><span>Upcoming fixtures</span><ArrowUpRight className="h-3 w-3" /></div>
          {[{ date: "12 Dec", match: "Falcons FC · Tigers FC" }, { date: "14 Dec", match: "Campus Comets · Ridge XI" }, { date: "16 Dec", match: "North Hawks · West Lions" }].map((item) => <div key={item.date} className="flex items-center gap-2 border-b border-brand-line/70 pb-1.5"><span className="w-9 shrink-0 text-[7px] text-brand-muted">{item.date}</span><span className="truncate text-[7px] font-medium text-brand-ink">{item.match}</span></div>)}
          <div className="flex items-center justify-between rounded-md bg-brand-mist/70 px-2 py-1.5 text-[7px]"><span className="text-brand-muted">Latest result</span><span className="font-semibold text-brand-ink">Falcons FC 2 – 1 Tigers FC</span></div>
        </div>
      </div>
    </div>
  );
}

function ParticipationChart({ role }: { role: DashboardRole }) {
  return (
    <div className="rounded-lg border border-brand-line bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-xs font-semibold text-brand-ink">{role === "student" ? "My participation" : "Participation by sport"}</p><p className="mt-1 text-[9px] text-brand-muted">Illustrative data · this term</p></div>
        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-brand-muted"><BarChart3 className="h-3.5 w-3.5" /> Weekly view</span>
      </div>
      <div className="mt-4 flex h-28 items-end gap-2 border-b border-brand-line pb-1 sm:h-36 sm:gap-3" role="img" aria-label="Illustrative sports participation chart">
        {["h-10", "h-16", "h-12", "h-20", "h-14", "h-24", "h-18", "h-28", "h-20", "h-24", "h-16", "h-28"].map((height, index) => (
          <span key={index} className={`flex-1 rounded-t-sm transition-all duration-500 ${index === 7 ? "bg-brand-lime" : index % 3 === 1 ? "bg-brand-cyan/75" : "bg-brand-deep/15"} ${height}`} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[8px] text-brand-muted"><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
    </div>
  );
}

function DashboardDemoView({ role }: { role: DashboardRole }) {
  if (role === "student") {
    return (
      <div className="grid gap-4 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-4">
          <div className="rounded-lg bg-brand-navy p-5 text-brand-paper">
            <DemoLabel light />
            <div className="mt-4 flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-brand-cyan/20 text-brand-cyan"><UserRound className="h-5 w-5" /></span><div><h3 className="font-display text-base font-semibold">Sara Ahmed</h3><p className="text-[10px] text-brand-paper/60">Student athlete · Demo profile</p></div></div>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-brand-paper/15 pt-4"><div><p className="text-[9px] text-brand-paper/55">Registered sports</p><p className="mt-1 font-display text-xl font-semibold">02</p></div><div><p className="text-[9px] text-brand-paper/55">Events attended</p><p className="mt-1 font-display text-xl font-semibold">12</p></div></div>
          </div>
          <div className="rounded-lg border border-brand-line bg-white p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-brand-ink">My teams</p><Trophy className="h-4 w-4 text-brand-muted" /></div><div className="mt-3 flex items-center gap-3"><TeamBadge name="Hawks" tone="cyan" /><div><p className="text-[10px] font-semibold text-brand-ink">North Hawks</p><p className="text-[9px] text-brand-muted">Basketball · Roster member</p></div></div></div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-brand-line bg-white p-4"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-brand-ink">Upcoming competitions</p><p className="mt-1 text-[9px] text-brand-muted">Your next campus fixtures</p></div><DemoLabel /></div><div className="mt-4 space-y-3">{[{ date: "16 Dec", name: "Winter League", match: "North Hawks vs West Lions", place: "Arena Court" }, { date: "19 Dec", name: "Campus Series", match: "Sky Spikers vs Court Falcons", place: "East Pavilion" }].map((item) => <div key={item.date} className="flex items-center gap-3 border-t border-brand-line pt-3"><span className="grid h-10 w-11 shrink-0 place-items-center rounded-md bg-brand-mist text-center text-[8px] font-semibold leading-3 text-brand-ink">{item.date}</span><div className="min-w-0 flex-1"><p className="text-[8px] font-medium text-brand-muted">{item.name}</p><p className="mt-0.5 truncate text-[10px] font-semibold text-brand-ink">{item.match}</p><p className="mt-1 flex items-center gap-1 text-[8px] text-brand-muted"><MapPin className="h-3 w-3" />{item.place}</p></div><ChevronRight className="h-4 w-4 text-brand-muted" /></div>)}</div></div>
          <ParticipationChart role={role} />
        </div>
      </div>
    );
  }

  if (role === "public") {
    return (
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-lg bg-brand-navy text-brand-paper">
          <div className="flex items-center justify-between border-b border-brand-paper/15 px-4 py-3"><span className="font-display text-[10px] font-semibold tracking-wide">CAMPUS SPORTS</span><span className="text-[8px] text-brand-paper/55">Public demo portal</span></div>
          <div className="p-5 sm:p-7"><span className="inline-flex items-center gap-1.5 rounded-full border border-brand-lime/30 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.1em] text-brand-lime"><Trophy className="h-3 w-3" /> Featured tournament</span><h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">The Campus Cup</h3><p className="mt-2 max-w-sm text-[10px] leading-5 text-brand-paper/65">The university’s illustrative football championship schedule, results, and competition updates.</p><div className="mt-6 grid grid-cols-3 gap-2 border-t border-brand-paper/15 pt-4"><div><p className="text-[8px] text-brand-paper/50">Competition</p><p className="mt-1 text-[9px] font-semibold">Football</p></div><div><p className="text-[8px] text-brand-paper/50">Stage</p><p className="mt-1 text-[9px] font-semibold">Quarter-finals</p></div><div><p className="text-[8px] text-brand-paper/50">Next match</p><p className="mt-1 text-[9px] font-semibold">12 December</p></div></div></div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg border border-brand-line bg-white p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-brand-ink">Fixtures & results</p><DemoLabel /></div><div className="mt-3 space-y-2">{[{ label: "UPCOMING", match: "Falcons FC vs Tigers FC", detail: "12 Dec · North Field", icon: Clock3 }, { label: "FINAL", match: "Falcons FC 2 – 1 Tigers FC", detail: "Campus Series · Final", icon: CheckCircle2 }].map(({ label, match, detail, icon: Icon }) => <div key={label} className="flex items-center gap-3 rounded-md bg-brand-mist/65 p-3"><span className="grid h-8 w-8 place-items-center rounded-md bg-white text-brand-ink"><Icon className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="text-[7px] font-semibold uppercase tracking-[0.1em] text-brand-muted">{label}</p><p className="mt-0.5 truncate text-[9px] font-semibold text-brand-ink">{match}</p><p className="text-[8px] text-brand-muted">{detail}</p></div></div>)}</div></div>
          <div className="rounded-lg border border-brand-line bg-white p-4"><p className="text-xs font-semibold text-brand-ink">Campus announcement</p><p className="mt-2 text-[10px] font-medium text-brand-ink">Winter League fixtures are now posted.</p><p className="mt-1 text-[8px] text-brand-muted">Illustrative announcement · 10 Dec</p></div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <MetricTile label="Registrations" value="1,248" change="+8.4%" icon={Users} />
          <MetricTile label="Active teams" value="18" change="+2 this term" icon={Trophy} />
          <MetricTile label="Upcoming matches" value="24" change="6 this week" icon={CalendarDays} />
          <MetricTile label="Attendance" value="88%" change="+4.2%" icon={CheckCircle2} />
        </div>
        <ParticipationChart role={role} />
      </div>
      <div className="space-y-4">
        <div className="rounded-lg border border-brand-line bg-white p-4"><div className="flex items-center justify-between"><div><p className="text-xs font-semibold text-brand-ink">Tournament activity</p><p className="mt-1 text-[9px] text-brand-muted">Campus Cup · Demo data</p></div><MoreHorizontal className="h-4 w-4 text-brand-muted" /></div><div className="mt-4 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full border-4 border-brand-lime/50 text-[9px] font-semibold text-brand-ink">68%</div><div><p className="text-[10px] font-semibold text-brand-ink">Quarter-finals</p><p className="text-[8px] text-brand-muted">8 teams · 4 fixtures remaining</p></div></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-brand-mist"><div className="h-full w-[68%] rounded-full bg-brand-lime" /></div></div>
        <div className="rounded-lg border border-brand-line bg-white p-4"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-brand-ink">Recent activity</p><DemoLabel /></div><div className="mt-3 space-y-3">{[{ name: "New registration", detail: "Basketball · Amna Malik", tone: "bg-brand-cyan/30" }, { name: "Fixture scheduled", detail: "Football · North Field", tone: "bg-brand-lime/60" }, { name: "Attendance recorded", detail: "Athletics · Track meet", tone: "bg-brand-mist" }].map((item) => <div key={item.name} className="flex items-center gap-2"><span className={`h-6 w-6 rounded-full ${item.tone}`} /><div><p className="text-[9px] font-medium text-brand-ink">{item.name}</p><p className="text-[8px] text-brand-muted">{item.detail}</p></div></div>)}</div></div>
      </div>
    </div>
  );
}

export function DashboardShowcase() {
  const [activeRole, setActiveRole] = useState<DashboardRole>("admin");
  const roles: DashboardRole[] = ["admin", "student", "public"];

  return (
    <div className="overflow-hidden rounded-xl border border-brand-line bg-brand-mist/65 shadow-soft">
      <div className="flex flex-col gap-4 border-b border-brand-line bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div><DemoLabel /><p className="mt-1 text-[9px] text-brand-muted">Every screen uses illustrative sample records.</p></div>
        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-lg bg-brand-mist p-1" role="tablist" aria-label="Choose a VarsityFlow dashboard preview">
          {roles.map((role) => (
            <Button
              key={role}
              type="button"
              role="tab"
              aria-selected={activeRole === role}
              aria-controls="dashboard-demo-panel"
              id={`dashboard-tab-${role}`}
              variant="ghost"
              size="sm"
              onClick={() => setActiveRole(role)}
              className={`h-8 shrink-0 rounded-md px-3 text-[9px] ${activeRole === role ? "bg-brand-navy text-brand-paper shadow-sm hover:bg-brand-deep hover:text-brand-paper" : "text-brand-muted"}`}
            >
              {roleLabels[role]}
            </Button>
          ))}
        </div>
      </div>
      <div
        role="tabpanel"
        id="dashboard-demo-panel"
        aria-labelledby={`dashboard-tab-${activeRole}`}
        className="p-3 sm:p-5 lg:p-6"
      >
        <div className="mb-4 flex items-center justify-between rounded-lg border border-brand-line bg-white px-3 py-2.5">
          <div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-md bg-brand-lime/45 text-brand-ink"><LayoutDashboard className="h-3.5 w-3.5" /></span><div><p className="text-[9px] font-semibold text-brand-ink">{roleLabels[activeRole]}</p><p className="text-[7px] text-brand-muted">Illustrative VarsityFlow workspace</p></div></div>
          <div className="flex items-center gap-3 text-brand-muted"><Search className="h-3.5 w-3.5" /><Bell className="h-3.5 w-3.5" /><span className="hidden text-[8px] sm:inline">Demo account</span></div>
        </div>
        <DashboardDemoView role={activeRole} />
      </div>
      <div className="flex items-center gap-2 border-t border-brand-line bg-white px-4 py-3 text-[8px] text-brand-muted sm:px-6"><ShieldCheck className="h-3.5 w-3.5 text-brand-cyan" /> Sample data only · No live university records are shown</div>
    </div>
  );
}