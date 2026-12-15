import Link from "next/link";

import { siteConfig } from "@/data/site-config";
import { fetchAppearanceSettings } from "@/lib/appearance";

export async function Footer() {
  const appearance = await fetchAppearanceSettings();

  return (
    <footer className="border-t border-[#e3ded2] bg-[#fffdf8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <Link href="/" className="text-xl font-black text-[#262320]">
            {appearance.logoText}
          </Link>
          <p className="max-w-md text-sm leading-6 text-[#6d675c]">
            {appearance.footerText}
          </p>
          <p className="text-xs text-[#a79e8e]">{siteConfig.footer.copyright}</p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#3d3831]">Sections</h2>
          <div className="mt-4 grid gap-2">
            {siteConfig.menus.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#6d675c] hover:text-[#c8402a]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#3d3831]">Info</h2>
          <div className="mt-4 grid gap-2">
            {siteConfig.footer.links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#6d675c] hover:text-[#c8402a]"
              >
                {item.label}
              </Link>
            ))}
            {siteConfig.socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-[#6d675c] hover:text-[#c8402a]"
                target="_blank"
                rel="noreferrer"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
