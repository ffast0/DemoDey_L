import React from "react";
import {
  Navbar,
  Collapse,
  IconButton,
  Select,
  Option,
} from "@material-tailwind/react";
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NavList({ onLinkClick, includeSelect }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const links = [
    { label: t("nav.home", "Home"), to: "/" },
    { label: t("nav.about", "About Us"), to: "/about" },
    { label: t("nav.contact", "Contacts"), to: "/contact" },
  ];

  const handleSelect = (value) => {
    if (value) navigate(value);
    if (onLinkClick) onLinkClick();
  };

  return (
    <ul className="flex flex-col gap-3 lg:flex-row lg:gap-6 items-center">
      {links.map(({ label, to }) => {
        const isActive = pathname === to;
        return (
          <li key={to}>
            <Link
              to={to}
              onClick={onLinkClick}
              className={
                "block px-4 py-2 rounded-lg text-sm font-medium transition " +
                (isActive
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "text-gray-700 hover:text-blue-500 dark:text-gray-200 dark:hover:text-blue-400")
              }
            >
              {label}
            </Link>
          </li>
        );
      })}

      {includeSelect && (
        <li className="mt-1 lg:mt-0">
          <Select
            label={t("nav.select.label", "Перейти в")}
            onChange={(val) => handleSelect(val)}
            className="min-w-[140px] bg-white/80 dark:bg-gray-800"
            containerProps={{ className: "bg-transparent" }}
            ripple={false}
          >
            <Option value="/food">{t("nav.select.food", "Food Shop")}</Option>
            <Option value="/shop">{t("nav.select.shop", "Everything Shop")}</Option>
          </Select>
        </li>
      )}
    </ul>
  );
}

export function NavbarSimple() {
  const [openNav, setOpenNav] = React.useState(false);
  const [darkMode, setDarkMode] = React.useState(false);
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);
  const closeMenu = () => setOpenNav(false);

  const handleQuickSelect = (value) => {
    if (value) navigate(value);
  };

  const cycleLang = () => {
    const next = i18n.language === "en" ? "ru" : i18n.language === "ru" ? "uz" : "en";
    i18n.changeLanguage(next);
    try {
      localStorage.setItem("appLang", next);
    } catch {}
  };

  const langLabel = (() => {
    const ln = (i18n.language || "en").slice(0, 2).toLowerCase();
    if (ln === "en") return "EN";
    if (ln === "ru") return "RU";
    if (ln === "uz") return "UZ";
    return ln.toUpperCase();
  })();

  return (
    <Navbar className="
      sticky top-0 z-50 mx-auto max-w-screen-xl
      px-6 py-3 mt-4 mb-6
      bg-white/70 dark:bg-gray-900/70
      backdrop-blur-md shadow-lg
      rounded-xl transition-colors
    ">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="
              text-2xl font-bold
              text-blue-600 dark:text-blue-400
              hover:text-blue-800 dark:hover:text-blue-200
              transition-colors
            "
          >
            MultiShop
          </Link>
        </div>

        <div className="hidden lg:block">
          <NavList onLinkClick={closeMenu} includeSelect />
        </div>

        <div className="flex items-center gap-3">
         

          <button
            onClick={cycleLang}
            className="px-3 py-1 rounded-md border border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:opacity-90 transition"
            aria-label={t("lang.change", "Change language")}
            title={t("lang.current", "Language") + `: ${langLabel}`}
            type="button"
          >
            {langLabel}
          </button>

          <IconButton
            variant="text"
            onClick={toggleTheme}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-transparent"
            ripple={false}
            aria-label={t("theme.toggle", "Toggle theme")}
          >
            {darkMode ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
          </IconButton>

          <IconButton
            variant="text"
            onClick={() => setOpenNav(!openNav)}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-transparent lg:hidden"
            ripple={false}
            aria-label={t("menu.toggle", "Toggle menu")}
          >
            {openNav ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </IconButton>
        </div>
      </div>

      <Collapse open={openNav} className="mt-4 lg:hidden">
        <div className="px-2">
          <NavList onLinkClick={closeMenu} includeSelect />
        </div>
      </Collapse>
    </Navbar>
  );
}
