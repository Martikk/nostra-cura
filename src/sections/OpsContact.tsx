import PrivacyLink from '../components/PrivacyLink';
import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { submitContact } from "../contact";
import { divisions } from "../divisions";
import { scrollToSection } from "../hooks/useHashScroll";
import { getIntent } from "../lib/intent";
import type { Topic } from "../lib/intent";
import "./OpsContact.css";

const staging = import.meta.env.VITE_STAGING === "true";
const formName = divisions.operations.form;

type Fields = {
  topic: Topic;
  service: string;
  name: string;
  email: string;
  message: string;
  company: string;
  phone: string;
  "bot-field": string;
};

const blank: Fields = { topic: "consultation", service: "unsure", name: "", email: "", message: "", company: "", phone: "", "bot-field": "" };

const serviceNames: Record<string, string> = {
  "project-management": "Project Management",
  estimating: "Estimating",
  operations: "Operations",
};

/** Heading, button and prompt follow what the visitor is asking for. */
const copy: Record<Topic, { title: string; lead: string; more: string; button: string; details: string; hint: string }> = {
  consultation: {
    title: "Let's discuss your project.",
    lead: "Tell us where you need support.",
    more: "We'll get in touch to discuss your project, priorities and next steps.",
    button: "Request a consultation",
    details: "Project details",
    hint: "Project type, timelines and where your team needs help.",
  },
  proposal: {
    title: "Request a proposal.",
    lead: "Share your scope and dates.",
    more: "Drawings help too. We'll reply with how we can support the work.",
    button: "Request a proposal",
    details: "Project details",
    hint: "Scope, drawings, bid dates and where you need support.",
  },
  question: {
    title: "Ask us a question.",
    lead: "Ask anything about how we work.",
    more: "We'll reply as soon as we can.",
    button: "Send question",
    details: "Your question",
    hint: "What would you like to know?",
  },
};

const Arrow = () => (
  <svg className="oc-arrow" width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 6h19M15 1l5 5-5 5" />
  </svg>
);

export default function OpsContact() {
  const uid = useId();
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [failure, setFailure] = useState("");
  const [extras, setExtras] = useState(false);
  const [received, setReceived] = useState(false);
  const done = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Fields>({ defaultValues: blank });

  // Links elsewhere on the page preselect what the visitor asked for.
  useEffect(() => {
    const apply = () => {
      const intent = getIntent();
      if (!intent) return;
      setSentTo(null);
      setValue("topic", intent.topic);
      setValue("service", intent.service ?? "unsure");
    };
    apply();
    window.addEventListener("nccg:intent", apply);
    return () => window.removeEventListener("nccg:intent", apply);
  }, [setValue]);

  // An invalid optional field must be visible to be corrected.
  const extrasInvalid = Boolean(errors.company || errors.phone);
  useEffect(() => {
    if (extrasInvalid) setExtras(true);
  }, [extrasInvalid]);

  useEffect(() => {
    if (sentTo === null) return;
    const heading = done.current;
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, [sentTo]);

  const topic = watch("topic") || "consultation";
  const service = watch("service");
  const text = copy[topic] ?? copy.consultation;
  const proposal = topic === "proposal";
  const chosen = proposal ? serviceNames[service] : undefined;

  const describe = (field: keyof Fields) =>
    errors[field] ? { "aria-invalid": true, "aria-describedby": `${uid}-${field}-error` } : {};
  const problem = (field: keyof Fields) =>
    errors[field] && <p className="oc-error" id={`${uid}-${field}-error`}>{errors[field]?.message}</p>;

  const onSubmit = async (data: Fields) => {
    setFailure("");
    const body = new URLSearchParams({
      "form-name": formName,
      "bot-field": data["bot-field"],
      topic: data.topic,
      service: data.topic === "proposal" ? data.service : "",
      name: data.name,
      company: data.company,
      email: data.email,
      phone: data.phone,
      message: data.message,
    }).toString();
    try {
      await submitContact(body);
      // The button confirms receipt before the confirmation replaces the form.
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setReceived(true);
        await new Promise(resolve => setTimeout(resolve, 650));
        setReceived(false);
      }
      reset(blank);
      setExtras(false);
      setSentTo(data.name.trim().split(/\s+/)[0] ?? "");
    } catch (error) {
      setFailure(error instanceof Error ? error.message : "Unable to send. Please try again or email us directly.");
    }
  };

  const openExtras = () => {
    setExtras(true);
    requestAnimationFrame(() => setFocus("company"));
  };

  return (
    <section className="oc" id="contact">
      <div className="oc-card">
        <div className="oc-head">
          <p className="oc-eyebrow">Operations Consulting</p>
          <h2 className="oc-title">
            <span className="oc-fade" key={topic}>{text.title}</span>
            {chosen && <span className="oc-chosen oc-fade" key={chosen}>{chosen}</span>}
          </h2>
          <p className="oc-text oc-fade" key={topic}>{text.lead} <span className="oc-text__more">{text.more}</span></p>
        </div>

        {sentTo !== null ? (
          <div className="oc-done" role="status">
            <svg className="oc-check" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="32" cy="32" r="29" opacity=".35" />
              <path d="m20 33 8.5 8.5L45 24" pathLength={1} />
            </svg>
            <h3 tabIndex={-1} ref={done}>{sentTo ? `Thank you, ${sentTo}.` : "Thank you."}</h3>
            <p>Your request has been received. We'll be in touch to discuss your project.</p>
            {staging && <p className="oc-note">Preview site: this was a test and no email was sent.</p>}
            <div className="oc-done__actions">
              <Link className="oc-link" to="/operations/#services" onClick={() => scrollToSection("services")}>Back to services <Arrow /></Link>
              <button type="button" className="oc-link oc-link--quiet" onClick={() => { setSentTo(null); requestAnimationFrame(() => setFocus("topic")); }}>Send another request</button>
            </div>
          </div>
        ) : (
          <form name={formName} method="POST" className="oc-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <p hidden>
              <label>Don't fill this out: <input tabIndex={-1} autoComplete="off" {...register("bot-field")} /></label>
            </p>

            <div className="oc-field">
              <label htmlFor={`${uid}-topic`}>How can we help?</label>
              <select className="oc-control" id={`${uid}-topic`} {...register("topic")}>
                <option value="consultation">Request a consultation</option>
                <option value="proposal">Request a proposal</option>
                <option value="question">Ask a question</option>
              </select>
            </div>

            <div className="oc-reveal" data-open={proposal}>
              <div className="oc-reveal__inner">
                <div className="oc-field">
                  <label htmlFor={`${uid}-service`}>Which service?</label>
                  <select className="oc-control" id={`${uid}-service`} {...register("service")}>
                    <option value="project-management">Project Management Support</option>
                    <option value="estimating">Estimating Support</option>
                    <option value="operations">Operations Support</option>
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="oc-row">
              <div className="oc-field">
                <label htmlFor={`${uid}-name`}>Name</label>
                <input className="oc-control" id={`${uid}-name`} autoComplete="name" enterKeyHint="next" aria-required="true"
                  {...register("name", { required: "Enter your name.", maxLength: { value: 120, message: "Use 120 characters or fewer." } })} {...describe("name")} />
                {problem("name")}
              </div>
              <div className="oc-field">
                <label htmlFor={`${uid}-email`}>Email</label>
                <input className="oc-control" id={`${uid}-email`} type="email" inputMode="email" autoComplete="email" enterKeyHint="next" aria-required="true"
                  {...register("email", { required: "Enter your email address.", pattern: { value: /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/, message: "Enter an email address like name@company.com." } })} {...describe("email")} />
                {problem("email")}
              </div>
            </div>

            <div className="oc-field">
              <label htmlFor={`${uid}-message`}>{text.details}</label>
              <textarea className="oc-control" id={`${uid}-message`} rows={4} placeholder={text.hint} aria-required="true"
                {...register("message", { required: topic === "question" ? "Enter your question." : "Tell us a little about the project.", maxLength: { value: 5000, message: "Use 5,000 characters or fewer." } })} {...describe("message")} />
              {problem("message")}
            </div>

            {!extras && (
              <button type="button" className="oc-more" aria-expanded="false" aria-controls={`${uid}-extras`} onClick={openExtras}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M7 1v12M1 7h12" /></svg>
                Add company and phone
              </button>
            )}
            <div className="oc-reveal oc-reveal--extras" id={`${uid}-extras`} data-open={extras}>
              <div className="oc-reveal__inner">
                <div className="oc-row">
                  <div className="oc-field">
                    <label htmlFor={`${uid}-company`}>Company <span className="oc-optional">(optional)</span></label>
                    <input className="oc-control" id={`${uid}-company`} autoComplete="organization" enterKeyHint="next"
                      {...register("company", { maxLength: { value: 160, message: "Use 160 characters or fewer." } })} {...describe("company")} />
                    {problem("company")}
                  </div>
                  <div className="oc-field">
                    <label htmlFor={`${uid}-phone`}>Phone <span className="oc-optional">(optional)</span></label>
                    <input className="oc-control" id={`${uid}-phone`} type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="done"
                      {...register("phone", { pattern: { value: /^[+\d\s().-]{7,40}$/, message: "Enter a phone number with at least 7 digits." } })} {...describe("phone")} />
                    {problem("phone")}
                  </div>
                </div>
              </div>
            </div>

            {failure && <p className="oc-alert" role="alert">{failure}</p>}

            <div className="visitor-check" role="status" aria-live="polite" />
            <button type="submit" className="oc-submit" disabled={isSubmitting}>
              <span>{received ? "Request received" : isSubmitting ? "Sending your request…" : text.button}</span>
              {received
                ? <svg className="oc-tick" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 10.5 4 4L16 6" pathLength={1} /></svg>
                : isSubmitting ? <span className="oc-spinner" aria-hidden="true" /> : <Arrow />}
            </button>

            <p className="oc-note">We use your details only to reply to your enquiry. <PrivacyLink /></p>
            {staging && <p className="oc-note">Preview site: this form is in test mode and does not send email.</p>}
          </form>
        )}

        <div className="oc-direct">
          <p>Prefer email?</p>
          <a href="mailto:info@nccg.ca">info@nccg.ca</a>
        </div>
      </div>
    </section>
  );
}
