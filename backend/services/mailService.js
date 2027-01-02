"use strict";

const { Resend } = require("resend");

const getResendClient = () => {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  return new Resend(apiKey);
};

const sendContactMessageEmails = async (contact) => {
  const resend = getResendClient();
  const businessEmail =
    process.env.BUSINESS_EMAIL || "info@zidoragrowth.com";
  const fromName = process.env.MAIL_FROM_NAME || "Zidora Growth";
  // This address uses the sending subdomain verified in Resend.
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "website@send.zidoragrowth.com";
  const from = `${fromName} <${fromEmail}>`;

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

  const messages = [
    {
      label: "business notification",
      payload: {
        from,
        to: [businessEmail],
        replyTo: contact.email,
        subject: `New website enquiry: ${contact.subject}`,
        text: adminText,
      },
    },
    {
      label: "customer acknowledgement",
      payload: {
        from,
        to: [contact.email],
        replyTo: businessEmail,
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
      },
    },
  ];

  const results = await Promise.allSettled(
    messages.map(async ({ label, payload }) => {
      const { data, error } = await resend.emails.send(payload);

      if (error) {
        throw new Error(`${label}: ${error.message}`);
      }

      console.info(`Contact enquiry ${label} accepted by Resend:`, data?.id);
      return data;
    })
  );

  const failures = results
    .map((result, index) => ({ result, label: messages[index].label }))
    .filter(({ result }) => result.status === "rejected");

  if (failures.length > 0) {
    failures.forEach(({ result, label }) => {
      console.error(
        `Contact enquiry ${label} failed:`,
        result.reason?.message || "Unknown Resend error"
      );
    });

    throw new Error(
      `${failures.length} of 2 contact enquiry emails failed to send`
    );
  }
};

module.exports = { sendContactMessageEmails };
