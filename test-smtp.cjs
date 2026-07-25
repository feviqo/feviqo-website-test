const nodemailer = require("nodemailer");
async function test() {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "rexanmedia01@gmail.com",
        pass: "hnwrrcsxdypvvtkf"
      }
    });
    await transporter.verify();
    console.log("SUCCESS: Credentials are valid.");
    const info = await transporter.sendMail({
      from: '"FEVIQO Agency" <rexanmedia01@gmail.com>',
      to: "rexanmedia01@gmail.com, partner@feviqo.com",
      subject: "Test Email - FEVIQO Notification System",
      text: "This is a test notification email from FEVIQO."
    });
    console.log("SUCCESS: Email sent!", info.messageId);
  } catch (e) {
    console.log("ERROR: " + e.message);
  }
}
test();

