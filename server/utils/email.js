const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.CONTACT_EMAIL,
    pass: process.env.CONTACT_PASS,
  },
});

const sendEmail = async (to, subject, html) => {
  await transporter.sendMail({
    from: `"Meal Angel" <${process.env.CONTACT_EMAIL}>`,
    to,
    subject,
    html,
  });
};

module.exports = { sendEmail };
