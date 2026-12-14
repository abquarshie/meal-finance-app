import { PageHead, Tabs } from "@/components/ui";

// Only the pages that belong together get tabs; the bottom bar takes you between the groups.
const GROUPS = [
  [{ href: "/meals/plan", label: "Plan" }, { href: "/meals/recipes", label: "Recipes" }],
  [{ href: "/pantry", label: "Pantry" }, { href: "/meals/fridge", label: "Fridge" }, { href: "/meals/household", label: "Household" }],
];

export function KitchenHead({ current, title }: { current: string; title: string }) {
  const tabs = GROUPS.find((g) => g.some((t) => current === t.href || current.startsWith(`${t.href}/`)));
  return (
    <>
      <PageHead title={title} />
      {tabs ? <Tabs current={current} tabs={tabs} /> : null}
    </>
  );
}
