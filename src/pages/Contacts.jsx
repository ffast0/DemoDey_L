import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  Button,
  Textarea,
  Input,
  Card,
  Typography,
} from "@material-tailwind/react";
import { useTranslation } from "react-i18next";

const Contacts = () => {
  const { t } = useTranslation();
  const form = useRef();

  function sendEmail(e) {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_jinqndm",
        "template_ipt8dkg",
        form.current,
        {
          publicKey: "eAcUUZnwSXBTfbBWA",
        }
      )
      .then(
        () => {
          const el = document.createElement("div");
          el.textContent = t("contact.success");
          el.className =
            "fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-md shadow-lg z-50 animate-pop";
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 3500);
          form.current.reset();
        },
        (error) => {
          const el = document.createElement("div");
          el.textContent = t("contact.fail");
          el.className =
            "fixed bottom-6 right-6 bg-red-600 text-white px-4 py-2 rounded-md shadow-lg z-50 animate-pop";
          document.body.appendChild(el);
          setTimeout(() => el.remove(), 3500);
          console.error(error);
        }
      );
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center transition-colors duration-500">
      <Card className="w-full max-w-3xl p-6 sm:p-8 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors duration-500">
        <div className="flex items-start justify-between mb-6 gap-4">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-indigo-50 dark:bg-indigo-900 flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
                <path d="M21 10v6a2 2 0 0 1-2 2h-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 7v6a2 2 0 0 0 2 2h4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 9l4-4 4 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div>
              <Typography variant="h5" className="text-gray-800 dark:text-gray-100 font-semibold">
                {t("contact.title")}
              </Typography>
              <Typography className="text-sm text-gray-500 dark:text-gray-400">
                {t("contact.subtitle")}
              </Typography>
            </div>
          </div>
        </div>

        <form ref={form} onSubmit={sendEmail} className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              required
              name="user_name"
              label={t("contact.name.label")}
              size="lg"
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
              inputProps={{
                className:
                  "text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-shadow duration-150",
              }}
            />
            <Input
              required
              name="user_email"
              type="email"
              label={t("contact.email.label")}
              size="lg"
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
              inputProps={{
                className:
                  "text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-shadow duration-150",
              }}
            />
          </div>

          <Textarea
            name="message"
            label={t("contact.message.label")}
            required
            rows={6}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg"
            textareaProps={{
              className:
                "text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 dark:focus:ring-indigo-600 transition-shadow duration-150",
            }}
          />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-2">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {t("contact.note")}
            </div>

            <Button
              type="submit"
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 active:scale-95 transform transition-all duration-150 shadow-md w-full sm:w-auto"
            >
              {t("contact.submit")}
            </Button>
          </div>
        </form>
      </Card>

      <style jsx global>{`
        .animate-pop {
          transform: translateY(8px);
          opacity: 0;
          animation: popIn 360ms forwards;
        }
        @keyframes popIn {
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        /* Снижение анимации, если у пользователя включен prefers-reduced-motion */
        @media (prefers-reduced-motion: reduce) {
          * {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Contacts;
