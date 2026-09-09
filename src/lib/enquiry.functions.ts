// import { createServerFn } from "@tanstack/react-start";
// import { Resend } from "resend";
// import { enquirySchema } from "@/lib/enquiry";

// const resend = new Resend(process.env.RESEND_API_KEY);

// export type EnquiryResponse = {
//   delivered: boolean;
//   message: string;
// };

// export const submitEnquiry = createServerFn({ method: "POST" })
//   .validator((data: unknown) => enquirySchema.parse(data))
//   .handler(async ({ data }): Promise<EnquiryResponse> => {
//     try {
//       await resend.emails.send({
//         from: "Website Contact <onboarding@resend.dev>", // Replace with your verified domain in production
//         to: "your-email@example.com", // Your email address where you want to receive messages
//         subject: data.workTitle ? `Enquiry — ${data.workTitle}` : "Website enquiry",
//         replyTo: data.email,
//         text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.kind}\nWork Title: ${data.workTitle || "N/A"}\n\nMessage:\n${data.message}`,
//       });

//       return {
//         delivered: true,
//         message: "Thank you for your message! It has been sent successfully.",
//       };
//     } catch (err) {
//       console.error("Failed to send message:", err);
//       return {
//         delivered: false,
//         message: "Failed to send message. Please try again later.",
//       };
//     }
//   });


// import { createServerFn } from "@tanstack/react-start";
// import { Resend } from "resend";
// import { enquirySchema } from "@/lib/enquiry";

// export type EnquiryResponse = {
//   delivered: boolean;
//   message: string;
// };

// export const submitEnquiry = createServerFn({ method: "POST" })
//   .validator((data: unknown) => enquirySchema.parse(data))
//   .handler(async ({ data }): Promise<EnquiryResponse> => {
//     // Safely retrieve the API key from process.env or import.meta.env
//     const apiKey = process.env.RESEND_API_KEY;

//     if (!apiKey) {
//       console.error("Missing RESEND_API_KEY in environment variables.");
//       return {
//         delivered: false,
//         message: "Server configuration error. Please try again later.",
//       };
//     }

//     const resend = new Resend(apiKey);

//     try {
//       await resend.emails.send({
//         from: "Website Contact <onboarding@resend.dev>", // Replace with your verified domain in production
//         to: "your-email@example.com", // Replace with your actual email address
//         subject: data.workTitle ? `Enquiry — ${data.workTitle}` : "Website enquiry",
//         replyTo: data.email, // Updated to replyTo for the standard Resend SDK
//         text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.kind}\nWork Title: ${data.workTitle || "N/A"}\n\nMessage:\n${data.message}`,
//       });

//       return {
//         delivered: true,
//         message: "Thank you for your message! It has been sent successfully.",
//       };
//     } catch (err) {
//       console.error("Failed to send message:", err);
//       return {
//         delivered: false,
//         message: "Failed to send message. Please try again later.",
//       };
//     }
//   });
import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquiry";

export type EnquiryResponse = {
  delivered: boolean;
  message: string;
};

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }): Promise<EnquiryResponse> => {
    // Access using bracket notation and a fallback to import.meta.env
    const env = (globalThis.process?.env || import.meta.env) as Record<string, string | undefined>;
    const apiKey = env['RESEND_API_KEY'] || env['VITE_RESEND_API_KEY'];

    if (!apiKey) {
      console.error("Missing RESEND_API_KEY in environment variables.");
      return {
        delivered: false,
        message: "Server configuration error. Please try again later.",
      };
    }

    const resend = new Resend(apiKey);

    try {
      await resend.emails.send({
        from: "Website Enquiry <onboarding@resend.dev>",
        to: "kavinnilamahendran@gmail.com",
        subject: data.workTitle ? `Enquiry — ${data.workTitle}` : "Website enquiry",
        replyTo: data.email,
        text: `Name: ${data.name}\nEmail: ${data.email}\nTopic: ${data.kind}\nWork Title: ${data.workTitle || "N/A"}\n\nMessage:\n${data.message}`,
      });

      return {
        delivered: true,
        message: "Thank you for your message! It has been sent successfully.",
      };
    } catch (err) {
      console.error("Failed to send message:", err);
      return {
        delivered: false,
        message: "Failed to send message. Please try again later.",
      };
    }
  });