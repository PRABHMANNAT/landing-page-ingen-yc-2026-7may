import { pageMeta } from "@/data/meta";
import AuthShell from "@/components/auth/AuthShell";
export const metadata = {
  ...pageMeta(
    "Workspace access",
    "Find your invitation or get help accessing iNGEN.",
  ),
  robots: { index: false },
};
export default function Login() {
  return <AuthShell mode="login" />;
}
