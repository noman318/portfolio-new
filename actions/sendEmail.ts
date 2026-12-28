"use server";
import { validateString } from "@/lib/utils";
import { Resend } from "resend";
import ContactEmail from "@/email/ContactEmail";
import React from "react";
const resend = new Resend(process.env.RESEND_API_KEY);

const SEND_FAILED =
  "Your message couldn't be sent. Please email me directly instead.";

export async function sendEmail(formData: FormData) {
  const senderEmail = formData.get("senderEmail") as string;
  const message = formData.get("message") as string;

  // Validate the inputs
  if (!validateString(senderEmail, 500)) {
    return {
      error: "Invalid sender email",
    };
  }
  if (!validateString(message, 5000)) {
    return {
      error: "Invalid message",
    };
  }

  // Send the email using Resend
  // Resend returns most failures in `error` instead of throwing.
  try {
    const { data, error } = await resend.emails.send({
      from: "Contact Form of Portfolio <onboarding@resend.dev>",
      to: "shaikhmohdnoman612@gmail.com",
      subject: "Message from contact form",
      replyTo: senderEmail,
      react: React.createElement(ContactEmail, { message, senderEmail }),
    });

    if (error) {
      console.error("Contact form email failed:", error);
      return { error: SEND_FAILED };
    }

    return { data };
  } catch (error: unknown) {
    console.error("Contact form email failed:", error);
    return { error: SEND_FAILED };
  }
}
