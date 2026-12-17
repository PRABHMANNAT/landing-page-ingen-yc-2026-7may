import AuthShell from "@/components/auth/AuthShell";
import { pageMeta } from "@/data/meta";
export const metadata = pageMeta(
  "Join early access",
  "Join the iNGEN waitlist for recruiter and FORGE student access updates.",
);
export default function Signup() {
  return (
    <>
      <AuthShell mode="waitlist" />
      <noscript>
        <form className="wrap" method="post" action="/api/waitlist">
          <label>
            Email address <input name="email" type="email" required />
          </label>
          <button className="btn">Join early access</button>
        </form>
      </noscript>
    </>
  );
}
