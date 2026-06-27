import { getSettingsAction } from "./_actions";
import { SettingsClient } from "./_components/SettingsClient";

export default async function AdminSettingsPage() {
  const settings = await getSettingsAction();
  return <SettingsClient initialSettings={settings} />;
}
