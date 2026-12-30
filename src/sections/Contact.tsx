import PrivacyLink from '../components/PrivacyLink';
import ContactSuccess from "../components/ContactSuccess";
import { submitContact } from "../contact";
import { FiMail, FiLock } from "react-icons/fi";
import { useState } from "react";
import { useForm } from "react-hook-form";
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
};

export default function Contact({ division = "people", workbook = false, personal = false }: { division?: DivisionKey; workbook?: boolean; personal?: boolean }) {
  const light = workbook || personal;
  const address = personal ? "liam@nccg.ca" : "info@nccg.ca";
  const [failure, setFailure] = useState("");
  const formName = personal ? "contact-liam" : workbook ? "contact-workbooks" : divisions[division].form;
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const operations = division === "operations";
  const encode = (data: Record<string, string>) =>
    Object.keys(data)
      .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(data[k] ?? ""))
      .join("&");

  const onSubmit = async (data: FormData) => {
    setFailure("");
    const payload = {
      "form-name": formName, // ОБЯЗАТЕЛЬНО: имя формы для Netlify
      ...data,
    };

    try {
      await submitContact(encode(payload));

      reset();
      setSent(true);
    } catch (e) {
      setFailure(e instanceof Error && e.name === "Error" ? e.message : "Unable to confirm delivery. Check your connection and try again.");

    }
  };

  return (
    <section className={light ? "liam__contact workbook-contact" : "contact contact--" + division} id={light ? "contact-liam" : "contact"}>

      <div className="contactcard">
        <div className="contactcard__info">
          <h2>{personal ? "Contact Liam" : workbook ? "Workbook Enquiries" : "Start a Conversation"}</h2>
          <p>{personal ? "Have a question, an idea, or something you'd like to discuss? I'd be happy to hear from you." : workbook ? "Interested in our workbooks for yourself, your team or your organization? We would be happy to discuss how these resources may be of benefit to you." : operations
            ? "Tell us about your company and where you need support. We will get in touch to discuss your next steps."
            : "Whether you have a question, an idea, or would like to learn more about our services, we would be happy to hear from you."}</p>

          <div className="contactcard__email-row">
            <span className="contactcard__icon"><FiMail aria-hidden="true" /></span>
            <div><h3>Email</h3><a href={"mailto:" + address} className="contactcard__email">{address}</a></div>
          </div>
        </div>

        {sent ? <ContactSuccess onReset={() => setSent(false)} /> : (
        <form
          name={formName}
          method="POST"
          className="contactcard__form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <p hidden>
            <label>Don’t fill this out: <input {...register("bot-field")} /></label>
          </p>

          <input type="hidden" name="form-name" value={formName} />

          <label>
            Name*
            <input
              required {...register("name", { required: "Name is required" })}
              autoComplete="name" enterKeyHint="next" placeholder="Your name"
            />
            {errors.name && <span className="error">{errors.name.message}</span>}
          </label>

            <label>
              <span>Company <span className="contactcard__optional">(optional)</span></span>
              <input {...register("company", { maxLength: { value: 160, message: "Company name is too long" } })}
                autoComplete="organization" enterKeyHint="next" placeholder="Your company" />
              {errors.company && <span className="error">{errors.company.message}</span>}
            </label>

          <label>
            <span>Phone <span className="contactcard__optional">(optional)</span></span>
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
            Email Address*
            <input
              required {...register("email", {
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
            {operations ? "What do you need support with?*" : "What would you like to discuss?*"}
            <textarea
              required {...register("message", { required: "Message is required" })}
              placeholder={personal ? "Tell me a little about what you’re looking for..." : workbook ? "Tell us a little about your workbook enquiry..." : operations ? "Project type, timelines and where your team needs help." : "Tell us about your situation, question, or how we can help."}
              rows={4}
            />
            {errors.message && <span className="error">{errors.message.message}</span>}
          </label>



          {failure && <p className="submission-error" role="alert">{failure}</p>}
          <div className="visitor-check" role="status" aria-live="polite" />
          <button type="submit" className="btn btn--submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          <p className="contactcard__privacy"><FiLock aria-hidden="true" />We use your details to respond to your enquiry. <PrivacyLink />.</p>
          {staging && <p className="contactcard__preview">Preview site: this form is in test mode and does not send email.</p>}
        </form>
        )}
      </div>

    </section>
  );
}
