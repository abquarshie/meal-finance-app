import Link from "next/link";
import { Suspense } from "react";
import { AddEntryButton } from "@/components/AddEntry";
import { BudgetList } from "@/components/Budgets";
import { TodayMeals } from "@/components/kitchen/TodayMeals";
import { Icon } from "@/components/icons";
import { MonthSelect } from "@/components/MonthSelect";
import { Empty, Kpi } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { monthName, monthOf, monthShort, today } from "@/lib/dates";
import { loadBook, windowStart } from "@/lib/load";
import { money } from "@/lib/money";

export const metadata = { title: "Home" };

export default async function Home({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const [user, base, sp] = await Promise.all([requireUser(), loadBook(), searchParams]);
  const now = today();
  const months = base.months(now);
  const period = sp.month && months.includes(sp.month) ? sp.month : monthOf(now);
  // an older month than the usual window is read on its own
  const b = `${period}-01` < windowStart(now) ? await loadBook(period) : base;

  const [inc, exp] = b.monthTotals(period);

  const balances = [...b.balances()];
  const everyday = new Set(b.everydayAccounts);
  const status = b.budgetStatus(period);
  const over = status.filter((s) => s.spent > s.limit).length;

  return (
    <>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-muted">{monthName(monthOf(now))}</div>
          <h1 className="page-title">Hello, {user.name}</h1>
        </div>
        <MonthSelect months={months} value={period} />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="stack">
          <div className="grid grid-cols-2 gap-3">
            <Kpi label={`Income · ${monthShort(period)}`} value={money(inc)} tone="in" />
            <Kpi label={`Expenses · ${monthShort(period)}`} value={money(exp)} tone="out" />
          </div>

          <details className="card">
            <summary className="[&_svg]:size-5 [&_svg]:text-muted"><Icon name="wallet" /> Account balances</summary>
            {balances.length ? (
              <div className="grid gap-x-6 sm:grid-cols-2">
                {balances.map(([n, v]) => (
                  <div className="flex justify-between gap-3 border-b border-line py-2 text-sm" key={n}>
                    <span className="truncate text-muted">{n}{everyday.has(n) ? null : <i className="tag">savings</i>}</span>
                    <b className={`tabular-nums${v < 0 ? " text-out" : ""}`}>{money(v)}</b>
                  </div>
                ))}
              </div>
            ) : <Empty>No accounts yet. <Link href="/settings">Add one in Settings</Link></Empty>}
          </details>

          {b.accountNames.length ? <AddEntryButton /> : (
            <div className="note">Add an account first in <Link href="/settings">Settings → Accounts</Link>.</div>
          )}

          {b.feature("kitchen") ? ( // the money figures show first; today's meals follow when they're read
            <Suspense fallback={<div className="skeleton h-32 rounded-2xl" />}><TodayMeals /></Suspense>
          ) : null}

        </div>

        <div className="stack">
          <details className="card">
            <summary>Budgets<span className="section-aside ml-auto">{monthName(period, false)}{over ? ` · ${over} over` : ""}</span></summary>
            {status.length ? <BudgetList status={status} /> : (
              <Empty>No monthly budgets yet. <Link href="/budgets">Set a budget</Link></Empty>
            )}
          </details>
        </div>
      </div>
    </>
  );
}
