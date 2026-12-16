import ContactSuccess from "../components/ContactSuccess";
import { submitContact } from "../contact";
import { FiMail, FiUsers, FiSend, FiLock } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "react-hot-toast";
import { divisions } from "../divisions";
import type { DivisionKey } from "../divisions";
import { getIntent } from "../lib/intent";
import "./Contact.css";

const staging = import.meta.env.VITE_STAGING === "true";

type FormData = {
  name: string;
  phone: string;
  "bot-field": string;
  email: string;
  message: string;
  company?: string;
  topic?: string;
  service?: string;
};

const serviceNames: Record<string, string> = { "project-management": "Project Management", estimating: "Estimating", operations: "Operations" };
const headings: Record<string, { title: string; text: string; button: string }> = {
  consultation: { title: "Request a Consultation", text: "Tell us about your company and what you need support with. We will reply to arrange a first conversation.", button: "Request a Consultation" },
  proposal: { title: "Request a Proposal", text: "Send us the scope, drawings or dates you are working with. We will reply with how we can support it.", button: "Request a Proposal" },
  question: { title: "Ask a Question", text: "Ask us anything about how we work with construction businesses. We will reply as soon as possible.", button: "Send Question" },
};

export default function Contact({ division = "people" }: { division?: DivisionKey }) {
  const formName = divisions[division].form;
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const operations = division === "operations";
  // The call-to-action routes above the form preselect what the visitor asked for.
  useEffect(() => {
    if (!operations) return;
    const apply = () => {
      const intent = getIntent();
      if (!intent) return;
      setSent(false);
      setValue("topic", intent.topic);
      setValue("service", intent.service ?? "unsure");
    };
    apply();
    window.addEventListener("nccg:intent", apply);
    return () => window.removeEventListener("nccg:intent", apply);
  }, [operations, setValue]);
  const topic = watch("topic") || "consultation";
  const service = watch("service") || "unsure";
  const heading = headings[topic] ?? headings.consultation;

  // helper: url-encode
  const encode = (data: Record<string, string>) =>
    Object.keys(data)
      .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k] ?? ""))
      .join("&");

  const onSubmit = async (data: FormData) => {
    setSent(false);
    const payload = {
      "form-name": formName, // ОБЯЗАТЕЛЬНО: имя формы для Netlify
      ...data,
    };

    try {
      await submitContact(encode(payload));

      // (опц.) toast.dismiss(); toast.success("Message sent!");
      reset();
      setSent(true);
    } catch (e) {
      toast.dismiss(); toast.error(e instanceof Error ? e.message : "Failed to send. Try again later.");
      console.error(e);

    }
  };

  return (
    <section className={"contact contact--" + division} id="contact">
      {/* <h2 className="contact__title">Get in touch</h2> */}

      <div className="contactcard">
        <div className="contactcard__info">
          <p className="contactcard__division">{divisions[division].name}</p>
          <h2>{operations ? heading.title : "Start a Conversation"}{operations && topic === "proposal" && serviceNames[service] && <span className="contactcard__service">{serviceNames[service]}</span>}</h2>
          <p>{operations
            ? heading.text
            : "Whether you have a question, an idea, or would like to learn more about our services, we would be happy to hear from you."}</p>

          <div className="contactcard__email-row">
            <span className="contactcard__icon"><FiMail aria-hidden="true" /></span>
            <div><h3>Email</h3><a href="mailto:info@nccg.ca" className="contactcard__email">info@nccg.ca</a></div>
          </div>
          <div className="contactcard__welcome"><FiUsers aria-hidden="true" /><div><p>We value every conversation and will respond as soon as possible.</p><strong>Thank you for reaching out.</strong></div></div>
        </div>

        {/* ВАЖНО: имя формы и атрибуты Netlify */}
        {sent ? <ContactSuccess onReset={() => setSent(false)} /> : (
        <form
          name={formName}
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          className="contactcard__form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* honeypot */}
          <p hidden>
            <label>Don’t fill this out: <input {...register("bot-field")} /></label>
          </p>

          {/* скрытое поле form-name для Netlify */}
          <input type="hidden" name="form-name" value={formName} />

          {operations && (
            <label>
              How can we help?
              <select {...register("topic")} defaultValue="consultation">
                <option value="consultation">Request a consultation</option>
                <option value="proposal">Request a proposal</option>
                <option value="question">Ask a question</option>
              </select>
            </label>
          )}
          {operations && topic === "proposal" && (
            <label>
              Which service?
              <select {...register("service")} defaultValue="unsure">
                <option value="project-management">Project Management Support</option>
                <option value="estimating">Estimating Support</option>
                <option value="operations">Operations Support</option>
                <option value="unsure">Not sure yet</option>
              </select>
            </label>
          )}

          <label>
            Name
            <input
              {...register("name", { required: "Name is required" })}
              autoComplete="name" enterKeyHint="next" placeholder="Your name"
            />
            {errors.name && <span className="error">{errors.name.message}</span>}
          </label>

          {operations && (
            <label>
              <span>Company <span className="contactcard__optional">(optional)</span></span>
              <input {...register("company", { maxLength: { value: 160, message: "Company name is too long" } })}
                autoComplete="organization" enterKeyHint="next" placeholder="Your company" />
              {errors.company && <span className="error">{errors.company.message}</span>}
            </label>
          )}

          <label>
            <span>Phone{operations && <span className="contactcard__optional"> (optional)</span>}</span>
            <input
              {...register("phone", {

                pattern: {
                  value: /^\+?[\d\s\-()]{7,20}$/,
                  message: "Invalid phone format",
                },
              })}
              type="tel" inputMode="tel" autoComplete="tel" enterKeyHint="next" placeholder="Your phone number"
            />
            {errors.phone && <span className="error">{errors.phone.message}</span>}
          </label>

          <label>
            Email Address
            <input
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
              placeholder="Your email address"
              type="email"
              inputMode="email"
              autoComplete="email"
            />
            {errors.email && <span className="error">{errors.email.message}</span>}
          </label>

          <label>
            {operations ? "What do you need support with?" : "What would you like to discuss?"}
            <textarea
              {...register("message", { required: "Message is required" })}
              placeholder={operations ? "Project type, timelines and where your team needs help." : "Tell us about your situation, question, or how we can help."}
              rows={4}
            />
            {errors.message && <span className="error">{errors.message.message}</span>}
          </label>

          {/* (опц.) reCAPTCHA — перед кнопкой */}


          <button type="submit" className="btn btn--submit" disabled={isSubmitting}>
            <FiSend aria-hidden="true" />{isSubmitting ? "Sending..." : operations ? heading.button : "Send Message"}
          </button>

          <p className="contactcard__privacy"><FiLock aria-hidden="true" />We use your details to respond to your enquiry. <a href={`/privacy/?from=${division}`}>Privacy Policy</a>.</p>
          {staging && <p className="contactcard__preview">Preview site: this form is in test mode and does not send email.</p>}
        </form>
        )}
      </div>

      <Toaster position="top-right" />
    </section>
  );
}
