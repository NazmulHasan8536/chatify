const { resendClient, sender } = require("../lib/resend");
const { createWelcomeEmailTemplate } = require("./emailTemplates.email");

const sendWelcomeEmail = async (email, name, clientURL) => {
  if (!email || !name || !clientURL) {
    throw new Error("Missing required parameters");
  }

  try {
    const { data, error } = await resendClient.emails.send({
      from: `${sender.name} <${sender.email}>`,
      to: [email],
      subject: "Welcome to Chatify!",
      html: createWelcomeEmailTemplate(name, clientURL),
    });

    if (error) {
      throw new Error(error.message);
    }

    console.log("Welcome Email Sent:", data?.id);
    return data;
  } catch (err) {
    console.error("sendWelcomeEmail error:", err.message);
    throw err;
  }
};

module.exports = { sendWelcomeEmail };
