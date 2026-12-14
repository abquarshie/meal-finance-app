import { redirect } from "next/navigation";

// Meal settings now live with the rest of the settings.
export default function KitchenSettings() {
  redirect("/settings/kitchen");
}
