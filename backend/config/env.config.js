"use strict";

const dotenv = require("dotenv");
const path = require("path");

dotenv.config({
  path: path.resolve(__dirname, "../.env"),
  override: true,
});

const env = {
  port: Number(process.env.PORT) || 3000,

  database: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    name: process.env.DB_NAME || "zidora_growth",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },

  mail: {
    smtpHost: process.env.SMTP_HOST || "mail.privateemail.com",
    smtpPort: Number(process.env.SMTP_PORT) || 587,
    smtpUser: process.env.SMTP_USER || "",
    smtpPassword: process.env.SMTP_PASSWORD || "",
    businessEmail: process.env.BUSINESS_EMAIL || "info@zidoragrowth.com",
    fromName: process.env.MAIL_FROM_NAME || "Zidora Growth",
  },

  nodeEnv: process.env.NODE_ENV || "development",
};

module.exports = env;