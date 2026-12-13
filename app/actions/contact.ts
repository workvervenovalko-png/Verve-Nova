"use server";

import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function submitContact(formData: {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
}) {
  try {
    await dbConnect();
    const contact = await Contact.create(formData);

    // Send Admin Alert + Client Confirmation via Hostinger SMTP
    try {
      const { resend } = await import("@/lib/resend");
      const { getContactTemplate } = await import("@/lib/mail-templates");
      const isCxInquiry = /bpo|cx|support/i.test(formData.service || "");
      const adminRecipient =
        process.env.SMTP_TO ||
        (isCxInquiry ? "cx@vervenovatech.com" : "sales@vervenovatech.com");

      await resend.emails.send({
        from: "Verve Nova Technologies <contact@vervenovatech.com>",
        to: adminRecipient,
        replyTo: formData.email,
        subject: `NEW PROJECT INQUIRY: ${formData.service} — ${formData.name}`,
        text: [
          `New Project Inquiry via vervenovatech.com`,
          `----------------------------------------`,
          `Name: ${formData.name}`,
          `Email: ${formData.email}`,
          `Phone: ${formData.phone}`,
          `Service: ${formData.service}`,
          `Budget: ${formData.budget || "Not specified"}`,
          `Timeline: ${formData.timeline || "Not specified"}`,
          ``,
          `Message:`,
          formData.message,
        ].join("\n"),
      });

      await resend.emails.send({
        from: "Verve Nova Technologies <contact@vervenovatech.com>",
        to: formData.email,
        replyTo: adminRecipient,
        subject: "Project Inquiry Received // Verve Nova Technologies",
        html: getContactTemplate(formData.name),
      });
    } catch (mailError) {
      console.error("Mail Error (Non-blocking):", mailError);
    }

    return { success: true, data: JSON.parse(JSON.stringify(contact)) };
  } catch (error: any) {
    console.error("Database Error:", error);
    return { success: false, error: error.message };
  }
}
