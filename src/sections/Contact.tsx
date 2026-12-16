import ContactSuccess from "../components/ContactSuccess";
import { submitContact } from "../contact";
import { FiMail, FiUsers, FiSend, FiLock } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "react-hot-toast";
import { divisions } from "../divisions";
import type { DivisionKey } from "../divisions";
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
};

export default function Contact({ division = "people" }: { division?: DivisionKey }) {
  const formName = divisions[division].form;
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const operations = division === "operations";
  // The call-to-action routes above the form preselect what the visitor asked for.
  useEffect(() => {
    if (!operations) return;
    const onTopic = (event: Event) => setValue("topic", (event as CustomEvent<string>).detail);
    window.addEventListener("nccg:topic", onTopic);
    return () => window.removeEventListener("nccg:topic", onTopic);
  }, [operations, setValue]);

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
          <h2>{operations ? "Book a Consultation" : "Start a Conversation"}</h2>
          <p>{operations
            ? "Tell us about your company and what you need support with. We will reply to arrange a first conversation."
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
              Company
              <input {...register("company", { maxLength: { value: 160, message: "Company name is too long" } })}
                autoComplete="organization" enterKeyHint="next" placeholder="Your company" />
              {errors.company && <span className="error">{errors.company.message}</span>}
            </label>
          )}

          <label>
            Phone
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

          {operations && (
            <label>
              How can we help?
              <select {...register("topic")} defaultValue="consultation">
                <option value="consultation">Book a consultation</option>
                <option value="proposal">Request a proposal</option>
                <option value="question">Ask a question</option>
              </select>
            </label>
          )}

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
            <FiSend aria-hidden="true" />{isSubmitting ? "Sending..." : operations ? "Request a Consultation" : "Send Message"}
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
