"use strict";

const nodemailer = require("nodemailer");

const getTransporter = () => {
  const host = process.env.SMTP_HOST || "mail.privateemail.com";
  const port = Number(process.env.SMTP_PORT) || 587;
  const secure = port === 465;

  if (!process.env.SMTP_USER || !process.env.SMTP_PASSWORD) {
    throw new Error("SMTP_USER and SMTP_PASSWORD must be configured");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    ...(port === 587 ? { requireTLS: true } : {}),
  });
};

const sendContactMessageEmails = async (contact) => {
  const transporter = getTransporter();
  const businessEmail =
    process.env.BUSINESS_EMAIL || "info@zidoragrowth.com";
  const fromName = process.env.MAIL_FROM_NAME || "Zidora Growth";
  const from = { name: fromName, address: process.env.SMTP_USER };

  const fullName = [contact.first_name, contact.last_name]
    .filter(Boolean)
    .join(" ");

  const adminText = [
    "A new enquiry has been submitted through the Zidora Growth website.",
    "",
    `Name: ${fullName}`,
    `Email: ${contact.email}`,
    `Phone: ${contact.phone || "Not provided"}`,
    `Subject: ${contact.subject}`,
    "",
    "Message:",
    contact.message,
  ].join("\n");

  await transporter.sendMail({
    from,
    to: businessEmail,
    replyTo: { name: fullName, address: contact.email },
    subject: `New website enquiry: ${contact.subject}`,
    text: adminText,
  });

  await transporter.sendMail({
    from,
    to: contact.email,
    subject: "We've received your enquiry | Zidora Growth",
    text: [
      `Hi ${contact.first_name},`,
      "",
      "Thank you for contacting Zidora Growth. We've received your enquiry and a member of our team will review it and get back to you.",
      "",
      "For your reference, your enquiry subject is:",
      contact.subject,
      "",
      "Best regards,",
      "Zidora Growth",
      businessEmail,
    ].join("\n"),
  });
};

module.exports = { sendContactMessageEmails };
