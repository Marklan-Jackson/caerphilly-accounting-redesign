import { FORM_ENDPOINT } from "@/data/site";

export type SubmitResult = { ok: true } | { ok: false; message: string };

// When this page loaded. The server rejects forms sent faster than a person could fill them in.
const loadedAt = Date.now();

const FALLBACK =
  "Your message could not be sent. Please call or email us instead.";

/** Sends a form to the PHP script on the hosting. */
export async function submitForm(form: HTMLFormElement): Promise<SubmitResult> {
  const body = new FormData(form);
  body.set("elapsed", String(Date.now() - loadedAt));
  try {
    const response = await fetch(FORM_ENDPOINT, { method: "POST", body });
    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;
    if (response.ok && data?.ok) return { ok: true };
    return { ok: false, message: data?.error ?? FALLBACK };
  } catch {
    return { ok: false, message: FALLBACK };
  }
}
