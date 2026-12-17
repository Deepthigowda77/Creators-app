import { useState } from "react";
import { Mail, Smartphone, X } from "lucide-react";
import AuthShell from "../../components/AuthShell";
import { Button, TextField } from "../../components/ui";
import { isEmail } from "../../lib/validators";

const Logo = () => (
  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-zinc-200" />
);

export default function SignIn({
  initialMode = "email",
  onClose,
  onEmail,
  onPhone,
  onSocial,
}) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const submitEmail = () => {
    if (!isEmail(email)) return setError("Please enter a valid email address.");
    onEmail(email.trim());
  };
  const digits = phone.replace(/\D/g, "").slice(0, 10);
  const pretty =
    digits.length > 5 ? `${digits.slice(0, 5)} ${digits.slice(5)}` : digits;

  return (
    <AuthShell onClose={onClose}>
      <div className="relative">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute -right-2 -top-2 rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
          >
            <X size={16} />
          </button>
        )}
        <Logo />
      </div>
      <h2 className="text-center text-sm font-semibold">
        Welcome to Creators.app
      </h2>
      <p className="mb-5 mt-1 text-center text-xs text-zinc-500">
        Please sign in or sign up below.
      </p>

      {mode === "email" ? (
        <>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold">Email</span>
            <button
              onClick={() => {
                setMode("phone");
                setError("");
              }}
              className="flex items-center gap-1 text-zinc-600"
            >
              <Smartphone size={12} /> Use Mobile Number
            </button>
          </div>
          <TextField
            placeholder="you@email.com"
            value={email}
            error={error}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && submitEmail()}
          />
          <Button
            className="mt-4 w-full"
            disabled={!email}
            onClick={submitEmail}
          >
            Continue with Email
          </Button>
          <div className="my-5 border-t border-zinc-100" />
          <div className="space-y-2">
            <Button
              variant="soft"
              className="flex w-full items-center justify-center gap-2 text-xs"
              onClick={() => onSocial("google")}
            >
              <span className="font-bold text-blue-500">G</span> Sign in with
              Google
            </Button>
            <Button
              variant="soft"
              className="flex w-full items-center justify-center gap-2 text-xs"
              onClick={() => onSocial("apple")}
            >
              <span></span> Sign in with Apple
            </Button>
          </div>
        </>
      ) : (
        <>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-semibold">Mobile number</span>
            <button
              onClick={() => setMode("email")}
              className="flex items-center gap-1 text-zinc-600"
            >
              <Mail size={12} /> Use Email
            </button>
          </div>
          <TextField
            placeholder="+91 00000 00000"
            inputMode="numeric"
            value={digits ? `+91 ${pretty}` : ""}
            onChange={(e) => setPhone(e.target.value.replace(/^\+?91/, ""))}
          />
          <Button
            className="mt-4 w-full"
            disabled={digits.length !== 10}
            onClick={() => onPhone(`+91 ${pretty}`)}
          >
            Send Code
          </Button>
        </>
      )}
    </AuthShell>
  );
}
