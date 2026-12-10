"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import Loader from "./Loader";
import { btn } from "./ui";

type State = { error?: string; ok?: string } | undefined;

export function Submit({ children, className = btn, pending: pendingLabel = "Zapisuję…" }: { children: React.ReactNode; className?: string; pending?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={`${className} items-center`}>
      {pending ? (
        <span className="inline-flex items-center gap-2">
          <Loader />
          {pendingLabel}
        </span>
      ) : (
        children
      )}
    </button>
  );
}

// Zwykły przycisk formularza akcji serwera: po kliknięciu, dopóki akcja trwa, zamiast napisu
// pokazuje kropkę objeżdżającą kwadrat. Napis zostaje niewidoczny pod spodem, więc przycisk nie zmienia rozmiaru.
export function PendingButton({ children, className = "", ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { pending } = useFormStatus();
  return (
    <button {...rest} disabled={pending || rest.disabled} aria-busy={pending} className={`relative ${className}`}>
      <Pending pending={pending}>{children}</Pending>
    </button>
  );
}

function Pending({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  if (!pending) return <>{children}</>;
  return (
    <>
      <span className="invisible">{children}</span>
      <span className="absolute inset-0 flex items-center justify-center">
        <Loader />
      </span>
    </>
  );
}

// Formularz akcji serwera z komunikatem o błędzie lub sukcesie
export function ActionForm({
  action,
  children,
  className,
  resetOnOk = false,
  toast = false,
}: {
  action: (s: State, f: FormData) => Promise<State>;
  children: React.ReactNode;
  className?: string;
  resetOnOk?: boolean;
  toast?: boolean;
}) {
  const [state, run] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (resetOnOk && state?.ok) ref.current?.reset();
  }, [state, resetOnOk]);
  return (
    <form ref={ref} action={run} className={className}>
      {children}
      {state?.error && <p role="alert" className={`${toast ? "fixed right-4 bottom-20 z-50 max-w-sm shadow-lg" : ""} rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-semibold text-red-800`}>{state.error}</p>}
      {state?.ok && <p role="status" className={`${toast ? "fixed right-4 bottom-20 z-50 max-w-sm shadow-lg" : ""} whitespace-pre-line rounded-xl bg-emerald-50 px-3.5 py-2.5 text-sm font-semibold text-emerald-900`}>{state.ok}</p>}
    </form>
  );
}

// Przycisk z potwierdzeniem (np. usunięcie)
export function ConfirmButton({ children, message, className = "" }: { children: React.ReactNode; message: string; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} aria-busy={pending} className={`relative ${className}`} onClick={(e) => { if (!confirm(message)) e.preventDefault(); }}>
      <Pending pending={pending}>{children}</Pending>
    </button>
  );
}
