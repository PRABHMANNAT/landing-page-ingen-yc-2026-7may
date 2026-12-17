import {share} from "@/data/meta"
import AuthShell from "@/components/auth/AuthShell";

export const metadata = {
  robots:{index:false},openGraph:share("Log in — iNGEN"),title:"Log in — iNGEN",
  description: "Find help accessing your invited iNGEN workspace.",
};

export default function LoginPage() {
  return <AuthShell mode="login" />;
}
