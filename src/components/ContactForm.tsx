import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { FiSend } from "react-icons/fi";
import { validationType } from "../type/types";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-violet-400/60 focus:bg-white/[0.06] focus:outline-none focus:ring-2 focus:ring-violet-500/30";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<validationType>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  const validateForm = (): boolean => {
    const validationErrors: validationType = {};

    if (!formData.email.trim()) {
      validationErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.email = "Email is not valid";
    }

    if (!formData.firstName.trim()) {
      validationErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      validationErrors.lastName = "Last name is required";
    }

    if (!formData.message.trim()) {
      validationErrors.message = "Message is required";
    }

    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const sendEmail = () => {
    if (!formRef.current) return;
    setStatus("sending");
    emailjs
      .sendForm(
        "service_38l5bqr",
        "template_fpr4tx2",
        formRef.current,
        "tLHxzJLhqO4YWH7bh"
      )
      .then(
        () => {
          setStatus("sent");
          setFormData({ firstName: "", lastName: "", email: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error);
          setStatus("error");
        }
      );
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) sendEmail();
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmitForm}
      noValidate
      className="card space-y-5 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First name"
            className={fieldClass}
          />
          {errors.firstName && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.firstName}</p>
          )}
        </div>
        <div>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last name"
            className={fieldClass}
          />
          {errors.lastName && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.lastName}</p>
          )}
        </div>
      </div>

      <div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          className={fieldClass}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
        )}
      </div>

      <div>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project or role"
          rows={5}
          className={`${fieldClass} resize-none`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn-primary disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send message"}
          <FiSend size={15} />
        </button>
        {status === "sent" && (
          <p className="text-sm text-emerald-400">
            Message sent. Thank you, I'll get back to you soon.
          </p>
        )}
        {status === "error" && (
          <p className="text-sm text-rose-400">
            Something went wrong. Please try again or email me directly.
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
