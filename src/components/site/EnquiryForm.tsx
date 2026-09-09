// import { useState } from "react";
// import { useServerFn } from "@tanstack/react-start";
// import { submitEnquiry, type EnquiryResponse } from "@/lib/enquiry.functions";
// import {
//   enquirySchema,
//   enquiryKinds,
//   kindsNeedingTitle,
//   type EnquiryInput,
// } from "@/lib/enquiry";
// import { site } from "@/data/site";

// type Props = {
//   /** Preselected reason — set when the form is opened from a work or product. */
//   defaultKind?: EnquiryInput["kind"];
//   /** Prefilled title of the photograph, artwork or design. */
//   defaultWorkTitle?: string;
// };

// const fieldClass =
//   "mt-2 w-full rounded-md border border-input bg-card px-4 py-3 text-lg text-foreground outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

// export function EnquiryForm({ defaultKind = "general", defaultWorkTitle = "" }: Props) {
//   const send = useServerFn(submitEnquiry);
//   const [values, setValues] = useState<EnquiryInput>({
//     name: "",
//     email: "",
//     kind: defaultKind,
//     workTitle: defaultWorkTitle,
//     message: "",
//   });
//   const [errors, setErrors] = useState<Partial<Record<keyof EnquiryInput, string>>>({});
//   const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
//   const [result, setResult] = useState<EnquiryResponse | null>(null);

//   const titleRequired = kindsNeedingTitle.includes(values.kind);

//   function set<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
//     setValues((v) => ({ ...v, [key]: value }));
//   }

//   const mailtoFallback = `mailto:${site.email}?subject=${encodeURIComponent(
//     values.workTitle ? `Enquiry — ${values.workTitle}` : "Website enquiry",
//   )}&body=${encodeURIComponent(
//     [
//       `Name: ${values.name}`,
//       `Email: ${values.email}`,
//       `About: ${values.kind}`,
//       values.workTitle ? `Work: ${values.workTitle}` : "",
//       "",
//       values.message,
//     ]
//       .filter(Boolean)
//       .join("\n"),
//   )}`;

//   async function onSubmit(event: React.FormEvent) {
//     event.preventDefault();
//     const parsed = enquirySchema.safeParse(values);
//     const nextErrors: Partial<Record<keyof EnquiryInput, string>> = {};

//     if (!parsed.success) {
//       for (const issue of parsed.error.issues) {
//         const key = issue.path[0] as keyof EnquiryInput;
//         if (!nextErrors[key]) nextErrors[key] = issue.message;
//       }
//     }
//     if (titleRequired && !values.workTitle?.trim()) {
//       nextErrors.workTitle = "Please name the photo, artwork or design you want.";
//     }

//     setErrors(nextErrors);
//     if (Object.keys(nextErrors).length > 0) return;

//     setStatus("sending");
//     try {
//       const response = await send({ data: parsed.data! });
//       setResult(response);
//     } catch {
//       setResult({
//         delivered: false,
//         message:
//           "Something went wrong sending the message. Please email it instead — the button below has the details ready.",
//       });
//     }
//     setStatus("done");
//   }

//   return (
//     <form onSubmit={onSubmit} noValidate className="max-w-2xl">
//       <div className="grid gap-6 sm:grid-cols-2">
//         <div>
//           <label htmlFor="enq-name" className="eyebrow">
//             Your name
//           </label>
//           <input
//             id="enq-name"
//             name="name"
//             autoComplete="name"
//             className={fieldClass}
//             value={values.name}
//             onChange={(e) => set("name", e.target.value)}
//             aria-invalid={Boolean(errors.name)}
//             aria-describedby={errors.name ? "enq-name-error" : undefined}
//           />
//           {errors.name && (
//             <p id="enq-name-error" className="mt-2 text-sm text-destructive">
//               {errors.name}
//             </p>
//           )}
//         </div>

//         <div>
//           <label htmlFor="enq-email" className="eyebrow">
//             Email
//           </label>
//           <input
//             id="enq-email"
//             name="email"
//             type="email"
//             autoComplete="email"
//             className={fieldClass}
//             value={values.email}
//             onChange={(e) => set("email", e.target.value)}
//             aria-invalid={Boolean(errors.email)}
//             aria-describedby={errors.email ? "enq-email-error" : undefined}
//           />
//           {errors.email && (
//             <p id="enq-email-error" className="mt-2 text-sm text-destructive">
//               {errors.email}
//             </p>
//           )}
//         </div>
//       </div>

//       <div className="mt-6">
//         <label htmlFor="enq-kind" className="eyebrow">
//           What is this about?
//         </label>
//         <select
//           id="enq-kind"
//           name="kind"
//           className={fieldClass}
//           value={values.kind}
//           onChange={(e) => set("kind", e.target.value as EnquiryInput["kind"])}
//         >
//           {enquiryKinds.map((k) => (
//             <option key={k.value} value={k.value}>
//               {k.label}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div className="mt-6">
//         <label htmlFor="enq-work" className="eyebrow">
//           Name of the photo, artwork or design{titleRequired ? "" : " (optional)"}
//         </label>
//         <input
//           id="enq-work"
//           name="workTitle"
//           className={fieldClass}
//           placeholder="e.g. Ridgeline, or Galerie Vertus identity"
//           value={values.workTitle ?? ""}
//           onChange={(e) => set("workTitle", e.target.value)}
//           aria-invalid={Boolean(errors.workTitle)}
//           aria-describedby={errors.workTitle ? "enq-work-error" : "enq-work-hint"}
//         />
//         {errors.workTitle ? (
//           <p id="enq-work-error" className="mt-2 text-sm text-destructive">
//             {errors.workTitle}
//           </p>
//         ) : (
//           <p id="enq-work-hint" className="mt-2 text-sm text-muted-foreground">
//             The title as it appears under the picture — it saves a round of emails.
//           </p>
//         )}
//       </div>

//       <div className="mt-6">
//         <label htmlFor="enq-message" className="eyebrow">
//           Message
//         </label>
//         <textarea
//           id="enq-message"
//           name="message"
//           rows={6}
//           className={fieldClass}
//           value={values.message}
//           onChange={(e) => set("message", e.target.value)}
//           aria-invalid={Boolean(errors.message)}
//           aria-describedby={errors.message ? "enq-message-error" : undefined}
//         />
//         {errors.message && (
//           <p id="enq-message-error" className="mt-2 text-sm text-destructive">
//             {errors.message}
//           </p>
//         )}
//       </div>

//       <div className="mt-8 flex flex-wrap items-center gap-4">
//         {/* <button type="submit" className="pill" disabled={status === "sending"}>
//           {status === "sending" ? "Sending…" : "Send message"}
//         </button> */}
//         <a href={mailtoFallback} className="pill">
//           Send by email
//         </a>
//       </div>

//       <div aria-live="polite" className="mt-6">
//         {result && (
//           <div
//             className={`rounded-md border p-4 ${
//               result.delivered ? "border-border bg-secondary" : "border-input bg-card"
//             }`}
//           >
//             <p>{result.message}</p>
//             {!result.delivered && (
//               <a href={mailtoFallback} className="pill mt-4 inline-flex">
//                 Open mail with these details
//               </a>
//             )}
//           </div>
//         )}
//       </div>
//     </form>
//   );
// }

import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitEnquiry, type EnquiryResponse } from "@/lib/enquiry.functions";
import {
  enquirySchema,
  enquiryKinds,
  kindsNeedingTitle,
  type EnquiryInput,
} from "@/lib/enquiry";

type Props = {
  /** Preselected reason — set when the form is opened from a work or product. */
  defaultKind?: EnquiryInput["kind"];
  /** Prefilled title of the photograph, artwork or design. */
  defaultWorkTitle?: string;
};

const fieldClass =
  "mt-2 w-full rounded-md border border-input bg-card px-4 py-3 text-lg text-foreground outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40";

export function EnquiryForm({ defaultKind = "general", defaultWorkTitle = "" }: Props) {
  const send = useServerFn(submitEnquiry);
  const [values, setValues] = useState<EnquiryInput>({
    name: "",
    email: "",
    kind: defaultKind,
    workTitle: defaultWorkTitle,
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryInput, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [result, setResult] = useState<EnquiryResponse | null>(null);

  const titleRequired = kindsNeedingTitle.includes(values.kind);

  function set<K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = enquirySchema.safeParse(values);
    const nextErrors: Partial<Record<keyof EnquiryInput, string>> = {};

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof EnquiryInput;
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
    }
    if (titleRequired && !values.workTitle?.trim()) {
      nextErrors.workTitle = "Please name the photo, artwork or design you want.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      const response = await send({ data: parsed.data! });
      setResult(response);
    } catch {
      setResult({
        delivered: false,
        message: "Something went wrong sending the message. Please try again later.",
      });
    }
    setStatus("done");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-2xl">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="eyebrow">
            Your name
          </label>
          <input
            id="enq-name"
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enq-name-error" : undefined}
          />
          {errors.name && (
            <p id="enq-name-error" className="mt-2 text-sm text-destructive">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-email" className="eyebrow">
            Email
          </label>
          <input
            id="enq-email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "enq-email-error" : undefined}
          />
          {errors.email && (
            <p id="enq-email-error" className="mt-2 text-sm text-destructive">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="enq-kind" className="eyebrow">
          What is this about?
        </label>
        <select
          id="enq-kind"
          name="kind"
          className={fieldClass}
          value={values.kind}
          onChange={(e) => set("kind", e.target.value as EnquiryInput["kind"])}
        >
          {enquiryKinds.map((k) => (
            <option key={k.value} value={k.value}>
              {k.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="enq-work" className="eyebrow">
          Name of the photo, artwork or design{titleRequired ? "" : " (optional)"}
        </label>
        <input
          id="enq-work"
          name="workTitle"
          className={fieldClass}
          placeholder="e.g. Ridgeline, or Galerie Vertus identity"
          value={values.workTitle ?? ""}
          onChange={(e) => set("workTitle", e.target.value)}
          aria-invalid={Boolean(errors.workTitle)}
          aria-describedby={errors.workTitle ? "enq-work-error" : "enq-work-hint"}
        />
        {errors.workTitle ? (
          <p id="enq-work-error" className="mt-2 text-sm text-destructive">
            {errors.workTitle}
          </p>
        ) : (
          <p id="enq-work-hint" className="mt-2 text-sm text-muted-foreground">
            The title as it appears under the picture — it saves a round of emails.
          </p>
        )}
      </div>

      <div className="mt-6">
        <label htmlFor="enq-message" className="eyebrow">
          Message
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={6}
          className={fieldClass}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "enq-message-error" : undefined}
        />
        {errors.message && (
          <p id="enq-message-error" className="mt-2 text-sm text-destructive">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" className="pill" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
      </div>

      <div aria-live="polite" className="mt-6">
        {result && (
          <div
            className={`rounded-md border p-4 ${
              result.delivered ? "border-border bg-secondary" : "border-input bg-card text-destructive"
            }`}
          >
            <p>{result.message}</p>
          </div>
        )}
      </div>
    </form>
  );
}