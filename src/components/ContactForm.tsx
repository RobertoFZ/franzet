"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { buildContactDraft, buildDiscoveryDraft, type ContactDraft } from "@/lib/contact-draft";
import { focusOptions, site, type AdvisoryFocus } from "@/lib/site";

const messages = {
  ready: "Borrador preparado. Revísalo y envíalo desde tu aplicación de correo.",
  copied: "Mensaje copiado. Pégalo en tu correo para enviarlo.",
  manual: "El navegador no pudo copiar el mensaje. El texto está seleccionado para que puedas copiarlo.",
  unavailable: "No se pudo abrir tu aplicación de correo. Copia el mensaje para enviarlo desde tu cuenta.",
  long: "El mensaje es demasiado largo para abrirlo como borrador. Cópialo completo para enviarlo.",
};
type Feedback = keyof typeof messages;

export default function ContactForm({ initialFocus }: { initialFocus?: AdvisoryFocus }) {
  const advisory = initialFocus !== undefined;
  const [draft, setDraft] = useState<ContactDraft | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [pending, setPending] = useState(false);
  const instructionsId = useId();
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLTextAreaElement>(null);
  const copyInFlight = useRef(false);
  const revision = useRef(0);

  useEffect(() => {
    if (feedback === "manual") {
      preview.current?.focus();
      preview.current?.select();
    } else if (feedback === "long" || feedback === "unavailable") {
      result.current?.focus();
    }
  }, [feedback, draft]);

  function prepare() {
    const currentForm = form.current;
    if (!currentForm?.reportValidity()) return null;
    const data = new FormData(currentForm);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const contact = value("contact");
    const digits = contact.replace(/\D/g, "").length;
    const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u.test(contact) ||
      (/^\+?[\d\s()-]+$/u.test(contact) && digits >= 10 && digits <= 15);
    const invalid = [
      { name: "name", valid: value("name").length >= 2, message: "Escribe tu nombre con al menos dos caracteres." },
      { name: "business", valid: advisory || value("business").length >= 2, message: "Escribe el nombre de tu negocio." },
      { name: "contact", valid: advisory || validContact, message: "Escribe un correo válido o un número de WhatsApp de 10 a 15 dígitos." },
      { name: "context", valid: value("context").length >= (advisory ? 20 : 10), message: "Cuéntame un poco más sobre lo que quieres resolver." },
    ].find((field) => !field.valid);
    if (invalid) {
      const field = currentForm.elements.namedItem(invalid.name) as HTMLInputElement | HTMLTextAreaElement;
      field.setCustomValidity(invalid.message);
      field.reportValidity();
      return null;
    }
    const details = { name: value("name"), context: value("context") };
    const next = advisory
      ? buildContactDraft({ ...details, email: value("email"), focus: value("focus"), link: value("link") })
      : buildDiscoveryDraft({ ...details, business: value("business"), contact });
    setDraft(next);
    return next;
  }

  function openEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (copyInFlight.current) return;
    const next = prepare();
    if (!next) return;
    if (next.href.length > 1900) {
      setFeedback("long");
      return;
    }
    setFeedback("ready");
    try {
      window.location.assign(next.href);
    } catch {
      setFeedback("unavailable");
    }
  }

  async function copyMessage() {
    if (copyInFlight.current) return;
    const next = prepare();
    if (!next) return;
    const version = revision.current;
    copyInFlight.current = true;
    setPending(true);
    try {
      await navigator.clipboard.writeText(next.copyText);
      if (revision.current === version) setFeedback("copied");
    } catch {
      if (revision.current === version) setFeedback("manual");
    } finally {
      copyInFlight.current = false;
      setPending(false);
    }
  }

  function localizeValidation(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
    if (field.validity.valueMissing) field.setCustomValidity("Completa este campo.");
    else if (field.validity.typeMismatch) field.setCustomValidity(field.type === "email"
      ? "Escribe un correo electrónico válido."
      : "Escribe un enlace completo, por ejemplo, https://ejemplo.mx.");
    else if (field.validity.tooShort) field.setCustomValidity(`Escribe al menos ${field.minLength} caracteres.`);
  }

  function clearPreview(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
    revision.current++;
    setDraft(null);
    setFeedback(null);
  }

  return (
    <div>
      <form
        ref={form}
        className="rf-form"
        aria-describedby={instructionsId}
        method="post"
        action={`mailto:${site.email}`}
        encType="text/plain"
        onSubmit={openEmail}
        onChange={clearPreview}
        onInvalid={localizeValidation}
      >
        <p className="rf-caption" id={instructionsId}>
          Abre un borrador en tu aplicación de correo o copia el mensaje para enviarlo desde el navegador.
        </p>
        <div className="rf-form-row">
          <label>
            Tu nombre
            <input name="name" autoComplete="name" minLength={2} maxLength={100} required />
          </label>
          {advisory ? (
            <label>
              Correo electrónico
              <input name="email" type="email" autoComplete="email" maxLength={254} required />
            </label>
          ) : (
            <label>
              Nombre del negocio
              <input name="business" autoComplete="organization" minLength={2} maxLength={120} required />
            </label>
          )}
        </div>
        {advisory ? (
          <label>
            ¿En qué necesitas ayuda?
            <select name="focus" defaultValue={initialFocus}>
              {focusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        ) : (
          <label>
            Correo electrónico o WhatsApp
            <input name="contact" autoCapitalize="none" autoCorrect="off" maxLength={254} required />
          </label>
        )}
        <label>
          {advisory ? "¿Qué estás construyendo y qué quieres resolver?" : "¿Qué te gustaría mejorar?"}
          <textarea name="context" rows={advisory ? 4 : 3} minLength={advisory ? 20 : 10} maxLength={4000} required />
        </label>
        {advisory && (
          <label>
            Enlace de contexto (opcional)
            <input name="link" type="url" maxLength={2000} />
          </label>
        )}
        <div className="rf-form-actions">
          <button type="submit" className="rf-action" aria-disabled={pending}>Abrir borrador de correo</button>
          <button type="button" className="rf-text-link rf-copy-button" onClick={copyMessage} aria-disabled={pending} aria-busy={pending}>
            {pending ? "Copiando…" : "Copiar mensaje"}
          </button>
        </div>
        <p className="rf-caption"><Link href="/privacidad">Aviso de privacidad</Link></p>
      </form>
      <noscript>
        <style>{".rf-form { display: none }"}</style>
        <p>Para compartir tu solicitud por correo, escribe a <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </noscript>
      <div className="rf-form-result" ref={result} tabIndex={-1}>
        <p className="rf-form-status" role="status">{feedback && messages[feedback]}</p>
        {draft && feedback && (
          <>
            {draft.href.length <= 1900 && <a className="rf-text-link" href={draft.href}>Abrir mi aplicación de correo</a>}
            <label>
              Mensaje para revisar o copiar
              <textarea ref={preview} readOnly rows={6} value={draft.copyText} />
            </label>
          </>
        )}
      </div>
    </div>
  );
}
