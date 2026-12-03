import { useState } from "react";
import { CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

type Mode = "register" | "signin";

type RegistrationForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  age: string;
  city: string;
  postalCode: string;
  country: string;
  phoneNumber: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
};

const blankRegistration: RegistrationForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  age: "",
  city: "",
  postalCode: "",
  country: "",
  phoneNumber: "",
  termsAccepted: false,
  privacyAccepted: false,
};

function browserProfileKey() {
  try {
    return window.localStorage.getItem("watchman-prayer-profile") || undefined;
  } catch {
    return undefined;
  }
}

export default function AccountAccess({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [mode, setMode] = useState<Mode>("register");
  const [registration, setRegistration] = useState<RegistrationForm>(blankRegistration);
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [recoveryMessage, setRecoveryMessage] = useState("");
  const utils = trpc.useUtils();
  const register = trpc.auth.register.useMutation();
  const signIn = trpc.auth.signIn.useMutation();
  const passwordRecoveryStatus = trpc.auth.passwordRecoveryStatus.useQuery(undefined, { enabled: false });

  const busy = register.isPending || signIn.isPending;
  const setField = <Key extends keyof RegistrationForm>(key: Key, value: RegistrationForm[Key]) => {
    setRegistration(current => ({ ...current, [key]: value }));
  };

  async function finishAuthentication(message: string) {
    await utils.auth.me.invalidate();
    toast.success(message);
    onAuthenticated();
  }

  async function submitRegistration(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (registration.password !== registration.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    try {
      await register.mutateAsync({
        name: registration.name,
        email: registration.email,
        password: registration.password,
        age: Number(registration.age),
        city: registration.city,
        postalCode: registration.postalCode,
        country: registration.country,
        phoneNumber: registration.phoneNumber,
        termsAccepted: registration.termsAccepted,
        privacyAccepted: registration.privacyAccepted,
        legacyProfileKey: browserProfileKey(),
      });
      await finishAuthentication("Your WatchMan account is ready.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Your account could not be created.");
    }
  }

  async function submitSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      await signIn.mutateAsync({ email: signInEmail, password: signInPassword });
      await finishAuthentication("Welcome back to WatchMan.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Sign-in failed.");
    }
  }

  async function showRecoveryStatus() {
    const response = await passwordRecoveryStatus.refetch();
    setRecoveryMessage(response.data?.message ?? "Password recovery is being prepared.");
  }

  return (
    <main className="account-access-shell">
      <section className="account-access-panel" aria-labelledby="account-title">
        <div className="account-brand" aria-label="The watchman"><img className="brand-seal" src="/icons/watchman-512.png" alt="" /><span><strong>The watchman</strong><small>Your prayer companion</small></span></div>
        <div className="account-intro">
          <p className="overline">A private place to pray</p>
          <h1 id="account-title">{mode === "register" ? "Begin your watch" : "Welcome back"}</h1>
          <p>{mode === "register" ? "Create your account to keep prayer progress, bookmarks, and your private prayer history in one place." : "Sign in to continue your personal prayer watch."}</p>
        </div>

        <div className="account-mode-tabs" role="tablist" aria-label="Account access">
          <button type="button" role="tab" aria-selected={mode === "register"} onClick={() => setMode("register")}>Create account</button>
          <button type="button" role="tab" aria-selected={mode === "signin"} onClick={() => setMode("signin")}>Sign in</button>
        </div>

        {mode === "register" ? (
          <form className="account-form" onSubmit={submitRegistration}>
            <div className="form-row two-up">
              <label><span>Full name</span><div className="input-with-icon"><UserRound size={17} /><input autoComplete="name" value={registration.name} onChange={event => setField("name", event.target.value)} required /></div></label>
              <label><span>Age</span><input type="number" inputMode="numeric" min="18" max="120" value={registration.age} onChange={event => setField("age", event.target.value)} required /></label>
            </div>
            <label><span>Email address</span><div className="input-with-icon"><Mail size={17} /><input type="email" autoComplete="email" value={registration.email} onChange={event => setField("email", event.target.value)} required /></div></label>
            <div className="form-row two-up">
              <label><span>Password</span><div className="input-with-icon"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} autoComplete="new-password" value={registration.password} onChange={event => setField("password", event.target.value)} minLength={12} required /><button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div><small>12+ characters with uppercase, lowercase, and a number.</small></label>
              <label><span>Confirm password</span><input type={showPassword ? "text" : "password"} autoComplete="new-password" value={registration.confirmPassword} onChange={event => setField("confirmPassword", event.target.value)} minLength={12} required /></label>
            </div>
            <fieldset className="address-fieldset"><legend>Profile information</legend>
              <div className="form-row two-up"><label><span>Postal / ZIP code</span><input autoComplete="postal-code" value={registration.postalCode} onChange={event => setField("postalCode", event.target.value)} required /></label><label><span>City</span><input autoComplete="address-level2" value={registration.city} onChange={event => setField("city", event.target.value)} required /></label></div>
              <div className="form-row two-up"><label><span>Country</span><input autoComplete="country-name" value={registration.country} onChange={event => setField("country", event.target.value)} required /></label><label><span>Phone number</span><input type="tel" autoComplete="tel" value={registration.phoneNumber} onChange={event => setField("phoneNumber", event.target.value)} required /></label></div>
            </fieldset>
            <label className="consent-check"><input type="checkbox" checked={registration.termsAccepted} onChange={event => setField("termsAccepted", event.target.checked)} required /><span>I am 18 or older and agree to the <Link href="/terms">Terms of Service</Link>.</span></label>
            <label className="consent-check"><input type="checkbox" checked={registration.privacyAccepted} onChange={event => setField("privacyAccepted", event.target.checked)} required /><span>I agree to the <Link href="/privacy">Privacy Policy</Link> and understand how my profile and prayer activity are used.</span></label>
            <button className="account-submit" type="submit" disabled={busy}>{busy ? "Creating your account…" : <><CheckCircle2 size={19} /> Create my account</>}</button>
          </form>
        ) : (
          <form className="account-form sign-in-form" onSubmit={submitSignIn}>
            <label><span>Email address</span><div className="input-with-icon"><Mail size={17} /><input type="email" autoComplete="email" value={signInEmail} onChange={event => setSignInEmail(event.target.value)} required /></div></label>
            <label><span>Password</span><div className="input-with-icon"><LockKeyhole size={17} /><input type={showPassword ? "text" : "password"} autoComplete="current-password" value={signInPassword} onChange={event => setSignInPassword(event.target.value)} required /><button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>
            <button className="account-submit" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
            <button className="recovery-link" type="button" onClick={showRecoveryStatus}>Forgot password?</button>
            {recoveryMessage && <p className="recovery-note" role="status">{recoveryMessage}</p>}
          </form>
        )}
        <p className="account-security"><ShieldCheck size={17} /> Passwords are protected with a one-way server-side hash. Email verification and password recovery will be added when WatchMan connects an email delivery service.</p>
      </section>
    </main>
  );
}
