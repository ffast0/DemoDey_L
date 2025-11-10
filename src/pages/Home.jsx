import React from "react";
import { Button, Card, Typography } from "@material-tailwind/react";
import { ShoppingBagIcon, CubeIcon, GlobeAltIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import logo from "../../public/Logo.jpg";
import { useTranslation } from "react-i18next";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 transition-colors">
      
      <section className="max-w-screen-xl mx-auto px-6 py-8 lg:py-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="w-full lg:w-1/2">
            <Typography variant="h1" className="!text-4xl md:!text-5xl lg:!text-6xl font-extrabold text-gray-900 dark:text-gray-100 leading-tight">
              {t("home.title")}
            </Typography>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              {t("home.intro")}
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <Link to="/food">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 dark:text-gray-300 text-gray-600">
                  {t("home.foodButton")}
                </Button>
              </Link>
              <Link to="/shop">
                <Button size="lg" variant="outlined" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30">
                  {t("home.everythingButton")}
                </Button>
              </Link>
              <span className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 ml-2">
                <GlobeAltIcon className="h-5 w-5 text-indigo-500" />
                {t("home.online")}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-md">
              <div className="flex items-start gap-3">
                <span className="p-2 rounded-md bg-emerald-50 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300">
                  <ShoppingBagIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-100">{t("home.features.fresh")}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t("home.features.fresh.desc")}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-md bg-indigo-50 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300">
                  <CubeIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-100">{t("home.features.home")}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t("home.features.home.desc")}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="p-2 rounded-md bg-yellow-50 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-300">
                  <GlobeAltIcon className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-sm font-medium text-gray-800 dark:text-gray-100">{t("home.features.delivery")}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{t("home.features.delivery.desc")}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center">
            <Card className="w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 overflow-hidden">
              <img
                src={logo}
                alt={t("home.title")}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">{t("card.title")}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{t("card.subtitle")}</div>
                  </div>
                  <div className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">24/7</div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link to="/food" className="text-sm text-center bg-emerald-50 dark:bg-emerald-800 text-emerald-700 dark:text-emerald-200 py-2 rounded-md hover:opacity-90">
                    {t("card.openFood")}
                  </Link>
                  <Link to="/shop" className="text-sm text-center bg-indigo-50 dark:bg-indigo-800 text-indigo-700 dark:text-indigo-200 py-2 rounded-md hover:opacity-90">
                    {t("card.openEverything")}
                  </Link>
                </div>

                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
                  {t("card.choose")}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="max-w-screen-xl mx-auto px-6 py-10">
        <Typography variant="h4" className="text-gray-900 dark:text-gray-100 font-semibold mb-6">{t("categories.title")}</Typography>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card className="p-6 flex items-start gap-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-300">
              <ShoppingBagIcon className="h-6 w-6" />
            </div>
            <div>
              <div className="font-semibold text-gray-800 dark:text-gray-100">{t("category.food.title")}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{t("category.food.desc")}</div>
              <div className="mt-4 flex gap-3">
                <Link to="/food"><Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">{t("card.openFood")}</Button></Link>
                <Link to="/food" className="self-center text-sm text-gray-600 dark:text-gray-300 hover:underline"> {t("category.food.title")}</Link>
              </div>
            </div>
          </Card>

          <Card className="p-6 flex items-start gap-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-300">
              <CubeIcon className="h-6 w-6" />
            </div>
            <div>
              <div className="font-semibold text-gray-800 dark:text-gray-100">{t("category.everything.title")}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{t("category.everything.desc")}</div>
              <div className="mt-4 flex gap-3">
                <Link to="/shop"><Button size="sm" className="bg-indigo-600 hover:bg-indigo-700">{t("card.openEverything")}</Button></Link>
                <Link to="/shop" className="self-center text-sm text-gray-600 dark:text-gray-300 hover:underline"> {t("category.everything.title")}</Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
