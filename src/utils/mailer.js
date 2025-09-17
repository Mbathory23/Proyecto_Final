const nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: process.env.MAIL_PORT,
  secure: false,
  auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
});

async function sendMail({ to, subject, text, html }){
  const info = await transporter.sendMail({
    from: `Ecommerce <${process.env.MAIL_USER}>`,
    to, subject, text, html
  });
  console.log('Mail sent', info.messageId);
  return info;
}

module.exports = { sendMail };
