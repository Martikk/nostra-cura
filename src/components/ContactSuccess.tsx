import { useEffect, useRef } from 'react';


export default function ContactSuccess({ onReset }: { onReset: () => void }) {
  const confirmation = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = confirmation.current;
    element?.focus({ preventScroll: true });
    element?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);
  return (
    <div className="contact-confirmation" role="status" tabIndex={-1} ref={confirmation}>
      <h3>Message Received</h3>
      <p>Thank you for reaching out.</p>
      <p>Your message has been successfully submitted. We will be in touch as soon as possible.</p>
      {import.meta.env.VITE_STAGING === "true" && <p className="contactcard__preview">Preview only. No email was sent.</p>}
      <button type="button" className="btn" onClick={onReset}>Send Another Message</button>
    </div>
  );
}
