import { Redirect } from "expo-router";
import { useProfileStore } from "../store/profileStore";

export default function Index() {
  const profile = useProfileStore((s) => s.profile);
  return <Redirect href={(profile ? "/(tabs)" : "/onboarding") as any} />;
}
