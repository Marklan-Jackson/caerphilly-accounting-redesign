import { FORM_ENDPOINT } from "@/data/site";

export type SubmitResult = { ok: true } | { ok: false; message: string };

const FALLBACK =
  "Your message could not be sent. Please call or email us instead.";

/** Sends a form to the PHP script on the hosting. */
export async function submitForm(form: HTMLFormElement): Promise<SubmitResult> {
  const body = new FormData(form);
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
