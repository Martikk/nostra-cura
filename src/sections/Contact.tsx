import ContactSuccess from "../components/ContactSuccess";
import { submitContact } from "../contact";
import { FiMail, FiSend, FiLock } from "react-icons/fi";
import { useState } from "react";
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
};

export default function Contact({ division = "people", workbook = false }: { division?: DivisionKey; workbook?: boolean }) {
  const formName = workbook ? "contact-workbooks" : divisions[division].form;
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,

    formState: { errors, isSubmitting },
  } = useForm<FormData>();

  const operations = division === "operations";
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
    <section className={workbook ? "liam__contact workbook-contact" : "contact contact--" + division} id={workbook ? "contact-liam" : "contact"}>
      {/* <h2 className="contact__title">Get in touch</h2> */}

      <div className="contactcard">
        <div className="contactcard__info">
          <h2>{workbook ? "Workbook Enquiries" : "Start a Conversation"}</h2>
          <p>{workbook ? "Interested in our workbooks for yourself, your team or your organization? We would be happy to discuss how these resources may be of benefit to you." : operations
            ? "Tell us about your company and where you need support. We will get in touch to discuss your next steps."
            : "Whether you have a question, an idea, or would like to learn more about our services, we would be happy to hear from you."}</p>

          <div className="contactcard__email-row">
            <span className="contactcard__icon"><FiMail aria-hidden="true" /></span>
            <div><h3>Email</h3><a href="mailto:info@nccg.ca" className="contactcard__email">info@nccg.ca</a></div>
          </div>
          {workbook && <p className="contactcard__thankyou">Thank you for reaching out.</p>}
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
            {workbook ? "Name*" : "Name"}
            <input
              {...register("name", { required: "Name is required" })}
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
            <span>Phone (optional)</span>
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
            {workbook ? "Email Address*" : "Email Address"}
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
            {workbook ? "What would you like to discuss?*" : operations ? "What do you need support with?" : "What would you like to discuss?"}
            <textarea
              {...register("message", { required: "Message is required" })}
              placeholder={workbook ? "Tell us a little about your workbook enquiry..." : operations ? "Project type, timelines and where your team needs help." : "Tell us about your situation, question, or how we can help."}
              rows={4}
            />
            {errors.message && <span className="error">{errors.message.message}</span>}
          </label>

          {/* (опц.) reCAPTCHA — перед кнопкой */}


          <button type="submit" className="btn btn--submit" disabled={isSubmitting}>
            <FiSend aria-hidden="true" />{isSubmitting ? "Sending..." : "Send message"}
          </button>

          <p className="contactcard__privacy"><FiLock aria-hidden="true" />We use your details to respond to your enquiry. <a href={`/privacy/?from=${workbook ? "workbooks" : division}`}>Privacy Policy</a>.</p>
          {staging && <p className="contactcard__preview">Preview site: this form is in test mode and does not send email.</p>}
        </form>
        )}
      </div>

      <Toaster position="top-right" />
    </section>
  );
}
