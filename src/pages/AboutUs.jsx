import React from "react";
import { useTranslation } from "react-i18next";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <div
      className="
        max-w-4xl mx-auto px-6 py-12
        bg-white dark:bg-gray-800
        rounded-lg shadow-md
        text-gray-900 dark:text-gray-100
        transition-colors duration-300
      "
    >
      <h1 className="text-4xl font-bold mb-6 text-center">
        {t("about.title")}
      </h1>

      <p className="text-lg mb-6">
        {t("about.intro")}
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">
          🎯 {t("about.mission.title")}
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          {t("about.mission.text")}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">
          💡 {t("about.why.title")}
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>{t("about.why.item.0")}</li>
          <li>{t("about.why.item.1")}</li>
          <li>{t("about.why.item.2")}</li>
          <li>{t("about.why.item.3")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">
          📞 {t("about.contact.title")}
        </h2>
        <p>{t("about.contact.email")}</p>
        <p>{t("about.contact.phone")}</p>
      </section>
    </div>
  );
};

export default AboutUs;
