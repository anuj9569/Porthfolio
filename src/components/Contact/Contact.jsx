import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiMail, FiPhone } from "react-icons/fi";

const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

const Contact = ({ isDark }) => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    if (isSending) return;

    const formData = new FormData(form.current);
    const payload = {
      user_name: String(formData.get("user_name") || "").trim(),
      user_email: String(formData.get("user_email") || "").trim(),
      user_phone: String(formData.get("user_phone") || "").trim(),
      subject: String(formData.get("subject") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    const digitsOnly = payload.user_phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      toast.error("Please enter a valid mobile number (10–15 digits).", {
        position: "top-right",
        autoClose: 3500,
        theme: isDark ? "dark" : "light",
      });
      return;
    }

    setIsSending(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 16000);
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const contentType = response.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await response.json().catch(() => ({}))
        : {};

      if (!contentType.includes("application/json")) {
        // Fallback for static hosting (e.g., Render Static Site) where /api/contact is not served by Node
        const fallbackResponse = await fetch(
          "https://formsubmit.co/ajax/anujnishad0015@gmail.com",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name: payload.user_name,
              email: payload.user_email,
              phone: payload.user_phone,
              _subject: `[Portfolio] ${payload.subject}`,
              message: payload.message,
            }),
            signal: controller.signal,
          }
        );

        const fallbackData = await fallbackResponse.json().catch(() => ({}));
        if (!fallbackResponse.ok || fallbackData.success === "false" || fallbackData.success === false) {
          throw new Error(
            fallbackData.message || "Failed to send message. Please try again."
          );
        }
      } else if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      toast.success("Message sent successfully! ✅", {
        position: "top-right",
        autoClose: 3000,
        theme: isDark ? "dark" : "light",
      });
      form.current.reset();
    } catch (error) {
      console.error("Error sending message:", error);
      const isTimeout = error?.name === "AbortError";
      const isNetworkError =
        error?.name === "TypeError" && /fetch/i.test(error?.message || "");
      toast.error(
        isTimeout
          ? "Request timed out. If deployed on Render Free tier, SMTP is blocked — set RESEND_API_KEY or BREVO_API_KEY."
          : isNetworkError
          ? "Server unreachable. Keep both frontend and backend running with: npm run dev:all"
          : error.message || "Unable to reach the mail server. Please try again.",
        {
          position: "top-right",
          autoClose: 5000,
          theme: isDark ? "dark" : "light",
        }
      );
    } finally {
      clearTimeout(timeoutId);
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-[7vw] lg:px-[14vw]"
    >
      <ToastContainer />

      <div className="text-center mb-6 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-wider">
          CONTACT
        </h2>
        <div className="w-20 sm:w-28 h-1 bg-sky-500 dark:bg-[#38bdf8] mx-auto mt-2"></div>
        <p className="text-slate-600 dark:text-gray-400 mt-3 text-xs sm:text-base md:text-lg font-medium max-w-xl mx-auto">
          I’d love to hear from you—reach out for any opportunities or questions!
        </p>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-[#040911] p-5 sm:p-7 rounded-2xl shadow-lg shadow-sky-500/10 border border-slate-200 dark:border-sky-400/20">
        <h3 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white text-center">
          Connect With Me <span className="ml-1">🚀</span>
        </h3>

        {/* Direct Contact Details */}
        <div className="mt-2.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-xs text-slate-600 dark:text-gray-400">
          <a
            href="mailto:anujnishad0015@gmail.com"
            className="inline-flex items-center gap-1.5 text-sky-600 dark:text-[#38bdf8] hover:underline"
          >
            <FiMail size={13} />
            <span>anujnishad0015@gmail.com</span>
          </a>
          <a
            href="tel:+919569756927"
            className="inline-flex items-center gap-1.5 text-sky-600 dark:text-[#38bdf8] hover:underline"
          >
            <FiPhone size={13} />
            <span>+91 9569756927</span>
          </a>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="mt-4 flex flex-col space-y-3 sm:space-y-4"
          autoComplete="off"
        >
          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base rounded-lg bg-slate-50 dark:bg-black text-slate-900 dark:text-white border border-slate-300 dark:border-neutral-700 focus:outline-none focus:border-sky-500 dark:focus:border-[#38bdf8]"
          />
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base rounded-lg bg-slate-50 dark:bg-black text-slate-900 dark:text-white border border-slate-300 dark:border-neutral-700 focus:outline-none focus:border-sky-500 dark:focus:border-[#38bdf8]"
          />
          <input
            type="tel"
            name="user_phone"
            placeholder="Your Mobile Number"
            inputMode="tel"
            required
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base rounded-lg bg-slate-50 dark:bg-black text-slate-900 dark:text-white border border-slate-300 dark:border-neutral-700 focus:outline-none focus:border-sky-500 dark:focus:border-[#38bdf8]"
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base rounded-lg bg-slate-50 dark:bg-black text-slate-900 dark:text-white border border-slate-300 dark:border-neutral-700 focus:outline-none focus:border-sky-500 dark:focus:border-[#38bdf8]"
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="4"
            required
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base rounded-lg bg-slate-50 dark:bg-black text-slate-900 dark:text-white border border-slate-300 dark:border-neutral-700 focus:outline-none focus:border-sky-500 dark:focus:border-[#38bdf8] resize-none"
          />

          <button
            type="submit"
            className={`w-full bg-gradient-to-r from-sky-500 to-sky-600 dark:from-sky-400 dark:to-sky-600 py-2.5 sm:py-3 text-sm sm:text-base text-white dark:text-black font-bold rounded-lg hover:opacity-90 transition ${
              isSending ? "opacity-60 cursor-not-allowed" : ""
            }`}
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </section>
  );
};

Contact.propTypes = {
  isDark: PropTypes.bool.isRequired,
};

export default Contact;
