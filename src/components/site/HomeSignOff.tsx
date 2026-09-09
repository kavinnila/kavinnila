import portrait from "@/assets/portrait-signature.png";
import { SocialIcons } from "./SocialIcons";
import { site } from "@/data/site";

/**
 * Home-page-only sign-off: portrait and handwritten signature, then the
 * icon-only social row. Used once, at the very bottom of the home page.
 */
export function HomeSignOff() {
  const year = new Date().getFullYear();

  return (
    <section className="mx-auto mt-28 max-w-[1400px] px-5 pb-6 sm:px-8">
      <div className="flex flex-col items-center text-center">
        <img
          src={portrait}
          alt={`${site.name}, photographed at the desk, above a handwritten signature`}
          loading="lazy"
          decoding="async"
          className="w-full max-w-2xl"
        />
        <p className="mt-6 text-sm text-muted-foreground">
          &copy; {year} {site.name}. All rights reserved.
        </p>
        <SocialIcons className="mt-4 justify-center" />
      </div>
    </section>
  );
}
