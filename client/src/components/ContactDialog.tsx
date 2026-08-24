/* Design reminder — Système Signal: preserve the existing technical contact modal, compact field rhythm, dark surfaces, cobalt action and accessible focus behavior. This component is lazy-loaded because it is needed only after a contact action. */
import { type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./ui/dialog";

export type ContactFormState = {
  name: string;
  email: string;
  message: string;
};

type ContactDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contactForm: ContactFormState;
  onFieldChange: (field: keyof ContactFormState, value: string) => void;
  contactEmailTouched: boolean;
  onEmailTouch: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
  isSubmitting: boolean;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactDialog({ open, onOpenChange, contactForm, onFieldChange, contactEmailTouched, onEmailTouch, onSubmit, onCopyEmail, emailCopied, isSubmitting }: ContactDialogProps) {
  const emailHasValue = contactForm.email.length > 0;
  const emailIsValid = emailPattern.test(contactForm.email.trim());
  const showEmailFeedback = contactEmailTouched && emailHasValue;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="contact-dialog">
        <DialogHeader className="contact-dialog-header">
          <p className="contact-dialog-kicker">OPEN CHANNEL / 10</p>
          <DialogTitle>Send a signal.</DialogTitle>
          <DialogDescription>Share a few details and your message will be sent securely.</DialogDescription>
        </DialogHeader>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="contact-form-field">
            <label htmlFor="contact-name">Name</label>
            <input id="contact-name" name="name" type="text" value={contactForm.name} onChange={(event) => onFieldChange("name", event.target.value)} autoComplete="name" required />
          </div>
          <div className="contact-form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={contactForm.email}
              onChange={(event) => { onEmailTouch(); onFieldChange("email", event.target.value); }}
              onBlur={onEmailTouch}
              autoComplete="email"
              required
              aria-invalid={showEmailFeedback && !emailIsValid}
              aria-describedby={showEmailFeedback ? "contact-email-feedback" : undefined}
              className={showEmailFeedback ? (emailIsValid ? "is-valid" : "is-invalid") : ""}
            />
            {showEmailFeedback ? <p id="contact-email-feedback" className={`contact-field-feedback ${emailIsValid ? "valid" : "invalid"}`} aria-live="polite">{emailIsValid ? <><Check size={12} aria-hidden="true" /> Email format looks good.</> : "Enter a valid email address."}</p> : null}
          </div>
          <div className="contact-form-field contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="contact-form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" value={contactForm.message} onChange={(event) => onFieldChange("message", event.target.value)} rows={5} required />
          </div>
          <DialogFooter className="contact-dialog-footer"><div className="contact-dialog-actions"><span className="contact-copy-wrap"><button type="button" className={`contact-copy-email${emailCopied ? " is-copied" : ""}`} onClick={onCopyEmail} aria-label="Copy email address" aria-describedby="contact-copy-tooltip"><span className="contact-copy-icon" aria-hidden="true"><Copy className="copy-email-icon" size={14} /><Check className="check-email-icon" size={14} /></span> Copy email address</button><span id="contact-copy-tooltip" className="contact-copy-tooltip" role="tooltip">{emailCopied ? "Copié !" : "Copier"}</span></span><button type="submit" className="contact-submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"} <ArrowUpRight size={15} aria-hidden="true" /></button></div></DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
