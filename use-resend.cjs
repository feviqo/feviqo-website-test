const fs = require('fs');

let content = fs.readFileSync('server.ts', 'utf-8');

// Import Resend
content = content.replace(
  'import nodemailer from "nodemailer";',
  'import { Resend } from "resend";\nconst resend = new Resend(process.env.RESEND_API_KEY);'
);

// Update sendEmailNotification
content = content.replace(
  /async function sendEmailNotification\(booking: any\) \{[\s\S]*?catch \(error\) \{\n    console\.error\("\[Notification Error\] Failed to send email alert via Nodemailer:", error\);\n  \}\n\}/,
  `async function sendEmailNotification(booking: any) {
  const notificationEmail = "rexanmedia01@gmail.com";
  const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const apiKey = process.env.RESEND_API_KEY;

  console.log(\`[Notification Trigger] New booking submitted: \${booking.id} by \${booking.name} (\${booking.company})\`);

  if (!apiKey) {
    console.warn("[Notification Warning] RESEND_API_KEY is not defined in the environment variables. Skipping real email transmission. You can set it in .env to enable real email deliveries.");
    return;
  }

  try {
    const { data, error } = await resend.emails.send({
      from: \`FEVIQO Lead Alert <\${fromEmail}>\`,
      to: notificationEmail,
      subject: \`🚨 [NEW LEAD] FEVIQO Consultation Request from \${booking.company}\`,
      html: \`
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #FAFAFC;">
          <h2 style="color: #6C5CE7; margin-bottom: 5px;">New Booking Request</h2>
          <p style="color: #666; font-size: 14px; margin-top: 0;">A prospective client just completed the consultation booking form.</p>
          
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          
          <table style="width: 100%; font-size: 14px; line-height: 1.6;">
            <tr>
              <td style="width: 30%; color: #888; font-weight: bold; padding: 6px 0;">Request ID</td>
              <td style="font-family: monospace; font-weight: bold; color: #111;">\${booking.id}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Client Name</td>
              <td style="color: #111;">\${booking.name}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Email</td>
              <td style="color: #111;"><a href="mailto:\${booking.email}" style="color: #6C5CE7; text-decoration: none;">\${booking.email}</a></td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Phone Number</td>
              <td style="color: #111; font-weight: bold;">\${booking.phone || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Company</td>
              <td style="color: #111; font-weight: bold;">\${booking.company}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Website</td>
              <td style="color: #111;">\${booking.website ? \`<a href="\${booking.website.startsWith('http') ? booking.website : \`https://\${booking.website}\`}" target="_blank" style="color: #6C5CE7; text-decoration: none;">\${booking.website}</a>\` : 'Not provided'}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Country (Invoice)</td>
              <td style="color: #111; font-weight: bold;">\${booking.country || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">State/Prov (Invoice)</td>
              <td style="color: #111; font-weight: bold;">\${booking.state || 'Not provided'}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Selected Plan</td>
              <td style="color: #111;"><span style="background-color: #EFEFFA; color: #6C5CE7; padding: 2px 8px; border-radius: 4px; font-weight: bold; font-size: 12px;">\${booking.plan || 'Growth Tier'}</span></td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Est. Monthly Budget</td>
              <td style="color: #2ED573; font-weight: bold;">\${booking.budget || 'Unspecified'}</td>
            </tr>
            <tr>
              <td style="color: #888; font-weight: bold; padding: 6px 0;">Referral Channel</td>
              <td style="color: #111;">\${booking.channel || 'Unspecified'}</td>
            </tr>
          </table>
          
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          
          <div style="background-color: #FFF; border: 1px solid #EAEAEA; padding: 15px; border-radius: 8px;">
            <span style="font-size: 11px; font-weight: bold; color: #888; text-transform: uppercase;">Client Brief Message:</span>
            <p style="margin: 8px 0 0 0; font-size: 13px; color: #333; line-height: 1.5; font-style: italic;">
              "\${booking.message || 'No custom brief supplied.'}"
            </p>
          </div>
          
          <div style="margin-top: 25px; text-align: center;">
            <a href="\${process.env.APP_URL || 'https://feviqo.com'}" style="background-color: #6C5CE7; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 14px; display: inline-block;">
              Open Secure Lead Center
            </a>
          </div>
          
          <p style="text-align: center; font-size: 11px; color: #AAA; margin-top: 30px;">
            This is an automated system notification from your FEVIQO web applet.
          </p>
        </div>
      \`
    });
    
    if (error) {
      console.error("[Notification Error] Resend failed:", error);
    } else {
      console.log(\`[Notification Success] Email notification successfully dispatched: \${data?.id}\`);
    }
  } catch (error) {
    console.error("[Notification Error] Failed to send email alert via Resend:", error);
  }
}`
);

// Check if it got replaced
if (!content.includes('const { data, error } = await resend.emails.send')) {
  console.log("Failed to replace sendEmailNotification");
}

fs.writeFileSync('server.ts', content);
