import { SettingsHead } from "@/components/SettingsTabs";
import { loadKitchen } from "@/lib/kitchen/load";
import { PeopleSettings } from "./PeopleSettings";

export const metadata = { title: "Meal settings" };

export default async function KitchenSettings() {
  const k = await loadKitchen();
  return (
    <>
      <SettingsHead current="/settings/kitchen" />
      <div className="max-w-[560px]"><PeopleSettings slots={k.slotPeople} household={k.household} /></div>
    </>
  );
}
