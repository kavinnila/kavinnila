import { Link, useLocation } from "@tanstack/react-router";
import { Moon } from "lucide-react";
import { Sun } from "lucide-react";
import { footerNav, primaryNav, site } from "@/data/site";
import { SocialIcons } from "./SocialIcons";
import { useState, useEffect } from "react";


export function SiteFooter() {
  const [isDark, setIsDark] = useState(false);

useEffect(() => {
  setIsDark(document.documentElement.classList.contains("dark"));
}, []);

const toggleDarkMode = () => {
  const next = !isDark;
  setIsDark(next);
  if (next) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

  const year = new Date().getFullYear();
  const location = useLocation();
  
  // Check if current page is the homepage
  const isHomePage = location.pathname === "/";

  return (
    <footer className="hairline-top mt-24">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display-md max-w-sm">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-muted-foreground">{site.intro}</p>
          <a href={`mailto:${site.email}`} className="link-rule mt-6 inline-block">
            {site.email}
          </a>
          <p className="mt-2 text-sm text-muted-foreground">{site.location}</p>
          
          {/* Hide SocialIcons on the homepage */}
          {!isHomePage && <SocialIcons className="mt-4 -ml-3" />}
        </div>

        <nav aria-label="Sections">
          <h2 className="eyebrow">Sections</h2>
          <ul className="mt-4 space-y-2">
            {primaryNav.map((item) => (
              <li key={item.to}>
                {/* Cast 'to' to any to avoid TanStack Router route type mismatch */}
                <Link to={item.to as any} className="link-rule">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More">
          <h2 className="eyebrow">More</h2>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.to}>
                {/* Cast 'to' to any to avoid TanStack Router route type mismatch */}
                <Link to={item.to as any} className="link-rule">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="hairline-top">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 px-5 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            &copy; {year} {site.name}. All images and writing original to this practice.
          </p>
          <p className="inline-flex items-center gap-2">
            <button
  type="button"
  onClick={toggleDarkMode}
  className="inline-flex items-center gap-2 hover:text-foreground transition-colors cursor-pointer"
  aria-label="Toggle dark mode"
>
  {isDark ? (
    <Sun className="size-4" aria-hidden="true" strokeWidth={1.5} />
  ) : (
    <Moon className="size-4" aria-hidden="true" strokeWidth={1.5} />
  )}
  {/* <span>{site.signOff}</span> */}
</button>

            {/* <Moon className="size-4" aria-hidden="true" strokeWidth={1.5} /> */}
            {site.signOff}
          </p>
        </div>
      </div>
    </footer>
  );
}
