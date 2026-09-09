// import { Link } from "@tanstack/react-router";
// import { useState } from "react";
// import { Menu, X, Volume2 } from "lucide-react";
// import { primaryNav, footerNav, site } from "@/data/site";

// export function SiteHeader() {
//   const [open, setOpen] = useState(false);
//   const links = [...primaryNav, ...footerNav];

//   return (
//     <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-sm">
//       <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
//         <div className="flex items-baseline gap-2">
//           {/* Interactive Popover Container */}
//           <div className="group relative inline-block cursor-pointer" tabIndex={0}>
//             <Link
//               to="/"
//               className="font-display text-2xl leading-none tracking-tight hover:underline decoration-dotted underline-offset-4"
//               aria-label={`${site.name} — home`}
//             >
//               {site.name}
//             </Link>

//             {/* Google Dictionary Style Popover Card */}
//             <div className="pointer-events-none absolute left-0 top-full z-50 mt-3 w-80 rounded-2xl border border-border bg-popover p-5 text-popover-foreground shadow-xl opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
//               <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
//                 Dictionary
//               </p>

//               <div className="mt-3 flex items-center gap-3">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
//                   <Volume2 className="h-4 w-4" />
//                 </div>
//                 <h3 className="text-2xl  capitalize text-foreground">
//                   {site.name}
//                 </h3>
//               </div>

//               <p className="mt-2 text-xs font-medium text-muted-foreground italic">
//                 proper noun
//               </p>

//               <ol className="mt-2 list-decimal pl-4 text-sm leading-relaxed text-foreground/90">
//                 <li>
//                   <span>
//                     {site.meaning || "The thing or idea that something represents; defender of mankind."}
//                   </span>
//                 </li>
//                 <li>
//                   <span>
//                   {site.meaning2 || "The thing or idea that something represents; defender of mankind."}
//                   </span>
//                 </li>
//               </ol>
//             </div>
//           </div>

//           <span className="hidden text-xs text-muted-foreground sm:inline">
//             {site.tagline}
//           </span>
//         </div>

//         <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
//           {primaryNav.map((item) => (
//             <Link
//               key={item.to}
//               to={item.to as any}
//               className="link-rule text-[0.95rem] text-foreground/80 hover:text-foreground"
//               activeProps={{ className: "text-foreground" }}
//             >
//               {item.label}
//             </Link>
//           ))}
//           <Link
//             to="/about"
//             className="link-rule text-[0.95rem] text-foreground/80 hover:text-foreground"
//             activeProps={{ className: "text-foreground" }}
//           >
//             About
//           </Link>
//           <Link to="/contact" className="pill">
//             Let&rsquo;s talk
//           </Link>
//         </nav>

//         <div className="flex items-center gap-3 xl:hidden">
//           <Link to="/contact" className="pill hidden sm:inline-flex">
//             Let&rsquo;s talk
//           </Link>
//           <button
//             type="button"
//             onClick={() => setOpen((v) => !v)}
//             className="pill-ghost"
//             aria-expanded={open}
//             aria-controls="mobile-nav"
//           >
//             {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
//             <span className="ml-2">{open ? "Close" : "Menu"}</span>
//           </button>
//         </div>
//       </div>

//       {open && (
//         <div id="mobile-nav" className="hairline-top bg-background xl:hidden">
//           <nav aria-label="Mobile" className="mx-auto max-w-[1400px] px-5 pb-8 pt-4 sm:px-8">
//             <ul className="divide-y divide-border">
//               {links.map((item) => (
//                 <li key={item.to}>
//                   <Link
//                     to={item.to as any}
//                     onClick={() => setOpen(false)}
//                     className="display-md block py-3"
//                     activeProps={{ className: "text-accent" }}
//                   >
//                     {item.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }

import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { Menu, X, Volume2 } from "lucide-react";
import { primaryNav, footerNav, site } from "@/data/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [...primaryNav, ...footerNav];
  
  // Store voices in a ref to ensure they are loaded
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const updateVoices = () => {
      voicesRef.current = window.speechSynthesis.getVoices();
    };

    updateVoices();
    
    // Chrome and Edge require the onvoiceschanged callback
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
  }, []);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(site.name);
      utterance.rate = 0.85; // Slightly slower speed

      const voices = voicesRef.current.length > 0 
        ? voicesRef.current 
        : window.speechSynthesis.getVoices();

      // 1. Look for a native Tamil voice first
      // 2. Fall back to an Indian English voice if Tamil isn't installed
      const selectedVoice = voices.find((v) => v.lang === "ta-IN" || v.lang.startsWith("ta"))
        || voices.find((v) => v.lang === "en-IN" || v.lang.startsWith("en-IN"));

      if (selectedVoice) {
        utterance.voice = selectedVoice;
        utterance.lang = selectedVoice.lang;
      } else {
        utterance.lang = "ta-IN";
      }

      window.speechSynthesis.speak(utterance);
    }
  };

  // ... rest of component

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <div className="flex items-baseline gap-2">
          {/* Interactive Popover Container */}
          <div className="group relative inline-block cursor-pointer" tabIndex={0}>
            <Link
              to="/"
              className="font-display text-2xl leading-none tracking-tight hover:underline decoration-dotted underline-offset-4"
              aria-label={`${site.name} — home`}
            >
              {site.name}
            </Link>

            {/* Google Dictionary Style Popover Card */}
            <div className="pointer-events-none absolute left-0 top-full z-50 mt-3 w-80 rounded-2xl border border-border bg-popover p-5 text-popover-foreground shadow-xl opacity-0 transition-all duration-200 ease-out group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Dictionary
              </p>

              <div className="mt-3 flex items-center gap-3">
                {/* Play Sound Button */}
                <button
                  type="button"
                  onClick={handleSpeak}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-transform active:scale-95 hover:opacity-90"
                  aria-label={`Pronounce ${site.name}`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>

                <h3 className="text-2xl capitalize text-foreground">
                  {site.name}
                </h3>
              </div>

              <p className="mt-2 text-xs font-medium text-muted-foreground italic">
                proper noun
              </p>

              <ol className="mt-2 list-decimal pl-4 text-sm leading-relaxed text-foreground/90 space-y-1.5">
                <li>
                  <span>
                    {site.meaning || "The thing or idea that something represents; defender of mankind."}
                  </span>
                </li>
                <li>
                  <span>
                    {site.meaning2 || "The thing or idea that something represents; defender of mankind."}
                  </span>
                </li>
              </ol>
            </div>
          </div>

          <span className="hidden text-xs text-muted-foreground sm:inline">
            {site.tagline}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.to}
              to={item.to as any}
              className="link-rule text-[0.95rem] text-foreground/80 hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/about"
            className="link-rule text-[0.95rem] text-foreground/80 hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
          <Link to="/contact" className="pill">
            Let&rsquo;s talk
          </Link>
        </nav>

        <div className="flex items-center gap-3 xl:hidden">
          <Link to="/contact" className="pill hidden sm:inline-flex">
            Let&rsquo;s talk
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="pill-ghost"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="size-4" aria-hidden="true" /> : <Menu className="size-4" aria-hidden="true" />}
            <span className="ml-2">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="hairline-top bg-background xl:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-[1400px] px-5 pb-8 pt-4 sm:px-8">
            <ul className="divide-y divide-border">
              {links.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to as any}
                    onClick={() => setOpen(false)}
                    className="display-md block py-3"
                    activeProps={{ className: "text-accent" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}