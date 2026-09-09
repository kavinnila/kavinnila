import { z } from "zod";

/** Client-safe schema shared by the form and the server handler. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please give your name").max(80, "Name is too long"),
  email: z.string().trim().email("Please give a valid email address").max(160),
  /** What the enquiry is about — set automatically when started from a work. */
  kind: z.enum(["print", "digital", "commission", "general"]),
  /** Title of the photograph, artwork or design being asked about. */
  workTitle: z
    .string()
    .trim()
    .max(120, "Title is too long")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "A sentence or two is enough")
    .max(1500, "Please keep it under 1500 characters"),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const enquiryKinds: { value: EnquiryInput["kind"]; label: string }[] = [
  { value: "print", label: "A print of a specific work" },
  { value: "digital", label: "A digital file / download" },
  { value: "commission", label: "A commission or project" },
  { value: "general", label: "Something else" },
];

/** Kinds where naming the work is required, not optional. */
export const kindsNeedingTitle: EnquiryInput["kind"][] = ["print", "digital"];
