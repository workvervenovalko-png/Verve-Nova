import nodemailer from "nodemailer";

export interface SendEmailOptions {
  from?: string;
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string;
  attachments?: Array<{
    filename: string;
    content: Buffer | string;
    contentType?: string;
  }>;
}

function formatFromHeader(rawFrom: string | undefined, smtpUser: string): string {
  if (!rawFrom) {
    return `"Verve Nova Technologies" <${smtpUser}>`;
  }
  // Keep display name from caller while forcing authenticated Hostinger mailbox address
  const match = rawFrom.match(/^([^<]+)</);
  const displayName = match ? match[1].trim().replace(/^["']|["']$/g, "") : "Verve Nova Technologies";
  return `"${displayName}" <${smtpUser}>`;
}

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error("Missing SMTP_USER or SMTP_PASS environment variable");
  }

  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT || 465);

  return {
    user,
    transporter: nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}

export const resend = {
  emails: {
    send: async (options: SendEmailOptions) => {
      try {
        const { user, transporter } = getTransporter();
        const fromHeader = formatFromHeader(options.from, user);

        console.log(`>>> [MAIL_SYSTEM] Sending Hostinger SMTP email via: ${user} -> ${options.to}`);

        const info = await transporter.sendMail({
          from: fromHeader,
          to: options.to,
          replyTo: options.replyTo || user,
          subject: options.subject,
          html: options.html,
          text: options.text,
          attachments: options.attachments,
        });

        return { data: { id: info.messageId }, error: null };
      } catch (error: any) {
        console.error(">>> [MAIL_SYSTEM] Hostinger SMTP Send Error:", error);
        return {
          data: null,
          error: { message: error?.message || "Hostinger SMTP send failed" },
        };
      }
    },
  },
};
