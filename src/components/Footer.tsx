import { Atom } from "lucide-react";
import { NavLink } from "react-router-dom";
import { FooterSection } from "../types/types";
import { tr } from "../i18n/translate";

const sections: FooterSection[] = [
  {
    title: tr("Mi cuenta"),
    links: [
      { label: tr("Análisis"), to: "/dashboard/analysis" },
      { label: tr("Facturación"), to: "/dashboard/billing" },
    ],
  },
  {
    title: tr("Servicios"),
    links: [
      {
        label: tr("Administrar servicios"),
        to: "/dashboard/admin-services",
      },
    ],
  },
  {
    title: tr("Asistente"),
    links: [{ label: "Atomcito", to: "/dashboard/atomcito" }],
  },
];

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  [
    "inline-block rounded-sm py-1 text-[17px] transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white dark:focus-visible:outline-zinc-950",
    isActive
      ? "font-semibold text-white underline decoration-2 underline-offset-8 dark:text-zinc-950"
      : "text-white/80 hover:text-white hover:underline hover:decoration-2 hover:underline-offset-8 dark:text-zinc-800/80 dark:hover:text-zinc-950",
  ].join(" ");

export default function Footer() {
  return (
    <footer className="w-full bg-[#a4d1e2] bg-linear-to-br from-[#9dc2d1] to-[#2c5565] px-6 pt-20 pb-12 text-white sm:px-11 dark:bg-[#a7d129] dark:bg-none dark:text-zinc-950">
      <div className="max-w-70.5">
        <div className="flex items-center gap-1.5">
          <Atom className="text-white dark:text-zinc-950" />
          <p className="text-base font-semibold tracking-tight">AtomPay</p>
        </div>
        <p className="mt-5 text-[17px] leading-6 text-white/80 dark:text-zinc-800/80">
          {tr("Controlá tus servicios, tus facturas y tus gastos en un solo lugar.")}
        </p>
        <hr className="mt-10 border-t border-white/30 dark:border-zinc-900/30" />
      </div>

      <nav
        aria-label="Footer"
        className="mt-13 grid grid-cols-1 gap-y-10 sm:grid-cols-3 sm:gap-x-10"
      >
        {sections.map((section) => (
          <div key={section.title}>
            <h3 className="text-base font-semibold tracking-tight">
              {section.title}
            </h3>

            <ul className="mt-4 flex flex-col gap-1.5">
              {section.links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} className={linkClasses}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <hr className="mt-12 border-t border-white/30 dark:border-zinc-900/30" />
      <div className="mt-11.5 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wide text-white/80 dark:text-zinc-800/80">
          {tr("© 2026 AtomInc, derechos reservados.")}
        </p>

        <ul className="flex items-center gap-6"></ul>
      </div>
    </footer>
  );
}