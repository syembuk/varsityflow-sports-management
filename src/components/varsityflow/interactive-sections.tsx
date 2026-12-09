import { useMemo, useState } from "react";
import { CalendarDays, CheckCircle2, ChevronRight, MapPin, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  demoFixtures,
  filterFixturesByCategory,
  fixtureFilters,
  frequentlyAskedQuestions,
  type FixtureFilter,
} from "@/lib/varsityflow-data";

function DemoLabel() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" /> Demo data
    </span>
  );
}

export function FixtureSection() {
  const [activeFilter, setActiveFilter] = useState<FixtureFilter>("All");
  const visibleFixtures = useMemo(
    () => filterFixturesByCategory(demoFixtures, activeFilter),
    [activeFilter],
  );

  return (
    <section id="fixtures" className="scroll-mt-24 bg-brand-paper py-20 sm:py-28">
      <div className="vf-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">Events & fixtures</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl">
              The next match is always within reach.
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-6 text-brand-muted">
              See upcoming competitions, match dates, teams, venues, and status in one clear schedule.
            </p>
            <div className="flex items-center gap-2 text-[9px] font-semibold text-brand-muted"><CalendarDays className="h-4 w-4 text-brand-ink" /> DEMO SCHEDULE · DECEMBER</div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-brand-line pb-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter fixtures by sport">
            {fixtureFilters.map((filter) => (
              <Button
                key={filter}
                type="button"
                variant="ghost"
                size="sm"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`h-8 rounded-md px-3 text-[10px] ${activeFilter === filter ? "bg-brand-navy text-brand-paper hover:bg-brand-deep hover:text-brand-paper" : "text-brand-muted hover:bg-brand-mist"}`}
              >
                {filter}
              </Button>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" onClick={() => setActiveFilter("All")} className="h-8 gap-1.5 text-[10px]">
            View all fixtures <ChevronRight className="h-3 w-3" />
          </Button>
        </div>

        <div className="hidden overflow-hidden rounded-b-lg border-x border-b border-brand-line bg-white md:block">
          <table className="w-full table-fixed text-left">
            <thead className="bg-brand-mist/70">
              <tr className="text-[9px] font-semibold uppercase tracking-[0.09em] text-brand-muted">
                <th scope="col" className="w-[13%] px-4 py-3">Date</th>
                <th scope="col" className="w-[23%] px-4 py-3">Competition</th>
                <th scope="col" className="w-[32%] px-4 py-3">Match</th>
                <th scope="col" className="w-[18%] px-4 py-3">Venue</th>
                <th scope="col" className="w-[14%] px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleFixtures.map((fixture) => (
                <tr key={`${fixture.date}-${fixture.home}`} className="border-t border-brand-line/80 text-[10px] text-brand-ink">
                  <td className="px-4 py-4 font-semibold">{fixture.date}<span className="mt-1 block text-[8px] font-normal text-brand-muted">{fixture.time}</span></td>
                  <td className="px-4 py-4"><span className="font-medium">{fixture.competition}</span><span className="mt-1 block text-[8px] text-brand-muted">{fixture.category}</span></td>
                  <td className="px-4 py-4"><span className="font-semibold">{fixture.home}</span><span className="mx-2 text-brand-muted">vs</span><span className="font-semibold">{fixture.away}</span></td>
                  <td className="px-4 py-4"><span className="inline-flex items-center gap-1.5 text-brand-muted"><MapPin className="h-3 w-3" />{fixture.venue}</span></td>
                  <td className="px-4 py-4"><span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lime/35 px-2 py-1 text-[8px] font-semibold text-brand-ink"><span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />{fixture.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-2 md:hidden">
          {visibleFixtures.map((fixture) => (
            <article key={`${fixture.date}-${fixture.home}`} className="rounded-lg border border-brand-line bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div><p className="text-[9px] font-medium text-brand-muted">{fixture.competition} · {fixture.category}</p><p className="mt-1 text-xs font-semibold text-brand-ink">{fixture.home} <span className="font-normal text-brand-muted">vs</span> {fixture.away}</p></div>
                <span className="shrink-0 rounded-full bg-brand-lime/35 px-2 py-1 text-[8px] font-semibold text-brand-ink">{fixture.status}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-brand-line pt-3 text-[9px] text-brand-muted"><span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3 w-3" />{fixture.date} · {fixture.time}</span><span className="inline-flex items-center gap-1.5"><MapPin className="h-3 w-3" />{fixture.venue}</span></div>
            </article>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[9px] text-brand-muted"><span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-brand-cyan" /> Illustrative fixture information only</span><DemoLabel /></div>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 bg-brand-mist/70 py-20 sm:py-28">
      <div className="vf-container grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">Questions, answered</p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl">A little more about VarsityFlow.</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-brand-muted">The platform experience shown here is a product concept with illustrative sample information.</p>
        </div>
        <div className="divide-y divide-brand-line border-y border-brand-line">
          {frequentlyAskedQuestions.map((item, index) => (
            <details key={item.question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-medium text-brand-ink marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-3"><span className="mt-0.5 font-sans text-[9px] font-semibold text-brand-muted">0{index + 1}</span>{item.question}</span>
                <Plus className="h-4 w-4 shrink-0 text-brand-muted transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="ml-7 mt-3 max-w-2xl pr-8 text-sm leading-6 text-brand-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}