import { PageHead, Tabs } from "./ui";

export function SettingsHead({ current }: { current: string }) {
  return (
    <>
      <PageHead title="Settings" />
      <Tabs current={current} tabs={[{ href: "/settings/accounts", label: "Accounts" },
        { href: "/settings/categories", label: "Categories" }, { href: "/settings/people", label: "People" },
        { href: "/settings/kitchen", label: "Meals" }]} />
    </>
  );
}
