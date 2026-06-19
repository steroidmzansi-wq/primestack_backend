import "dotenv/config";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const from = process.env.EMAIL_FROM || "customer@support.dristig.online";

const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0; padding:0; background-color:#f9f9f9; font-family:Arial, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f9f9f9">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:8px; overflow:hidden;">
            
            <!-- Header -->
            <tr>
              <td align="center" style="background-color:#4169E1; color:#ffffff; font-size:24px; font-weight:bold; padding:40px 20px;">
                Welcome to Dristig Online!
              </td>
            </tr>

            <!-- Content -->
            <tr>
              <td style="padding:20px 10px; color:#333333; font-size:16px; line-height:1.5; text-align:center;">
                <p style="margin:0 0 15px 0;">Hi there,</p>
                <p style="margin:0 0 15px 0;">
                  Discover our premium collection of health and performance supplements, designed to help you achieve your goals faster.
                </p>
                <p style="margin:0 0 20px 0;">
                  Join thousands of satisfied customers who trust Dristig Online for quality, safety, and results.
                </p>
                <a href="https://www.dristig.online" style="display:inline-block; background-color:#4169E1; color:#ffffff; text-decoration:none; padding:10px 20px; border-radius:6px; font-weight:bold;">Shop Now</a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:20px; font-size:12px; color:#999999; text-align:center;">
                You received this email because you signed up on our website.<br>
                Dristig Online | <a href="https://www.dristig.online" style="color:#999999; text-decoration:none;">Visit our website</a>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

const new_html = `<!doctype html>
<html lang="en">
  <body
    style="
      margin: 0;
      padding: 0;
      background-color: #f4f4f4;
      font-family: Arial, sans-serif;
    "
  >
    <table
      width="100%"
      cellpadding="0"
      cellspacing="0"
      border="0"
      bgcolor="#f4f4f4"
    >
      <tr>
        <td align="center">
          <table
            width="600"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              background-color: #ffffff;
              border-radius: 8px;
              overflow: hidden;
            "
          >
            <!-- Header -->
            <tr>
              <td
                align="center"
                style="
                  background-color: #4169E1;
                  color: #ffffff;
                  font-size: 28px;
                  font-weight: bold;
                  padding: 40px 20px;
                "
              >
                Welcome to Dristig
              </td>
            </tr>

            <!-- Intro -->
            <tr>
              <td
                style="
                  padding: 30px 20px;
                  color: #333333;
                  font-size: 16px;
                  line-height: 1.5;
                  text-align: center;
                "
              >
                <p style="margin: 0 0 15px 0; font-weight: bold">
                  Welcome to the Future!
                </p>
                <p style="margin: 0 0 15px 0">
                  Dristig is your all-in-one tech partner — from websites to
                  mobile apps, web applications, email automation, and beyond.
                  We’re a new South African based tech startup built to help
                  businesses thrive online.
                </p>
                <a
                  href="https://www.dristig.online"
                  style="
                    display: inline-block;
                    background-color: #4169E1;
                    color: #ffffff;
                    text-decoration: none;
                    padding: 12px 28px;
                    border-radius: 30px;
                    font-weight: bold;
                    font-size: 16px;
                    font-family: Arial, sans-serif;
                    box-shadow: 0 4px 8px rgba(79, 70, 229, 0.4);
                    transition: all 0.2s ease-in-out;
                  "
                  onmouseover="
                    this.style.backgroundColor = '#3b36b0';
                    this.style.boxShadow = '0 6px 12px rgba(79,70,229,0.5)';
                  "
                  onmouseout="
                    this.style.backgroundColor = '#4169E1';
                    this.style.boxShadow = '0 4px 8px rgba(79,70,229,0.4)';
                  "
                >
                  Discover Our Services
                </a>
              </td>
            </tr>

            <!-- Two Grid Items -->
            <tr>
              <td style="padding: 20px">
                <table width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <!-- Left Image -->
                    <td width="50%" valign="middle" style="padding: 10px">
                    <p style="margin: 0 0 10px 0; font-weight: bold">
                        Web & Mobile Apps
                      </p>
                    </td>
                    <!-- Right Text -->
                    <td
                      width="50%"
                      valign="middle"
                      style="
                        padding: 10px;
                        color: #333333;
                        font-size: 15px;
                        line-height: 1.4;
                      "
                    >
                      <p style="margin: 0 0 10px 0; font-weight: bold">
                        Web & Mobile Apps
                      </p>
                      <p style="margin: 0">
                        Custom websites, web apps, and mobile applications built
                        to scale and impress.
                      </p>
                    </td>
                  </tr>
                  <tr>
                    <!-- Left Text -->
                    <td
                      width="50%"
                      valign="middle"
                      style="
                        padding: 10px;
                        color: #333333;
                        font-size: 15px;
                        line-height: 1.4;
                      "
                    >
                      <p style="margin: 0 0 10px 0; font-weight: bold">
                        Automation & Growth
                      </p>
                      <p style="margin: 0">
                        Email automation, workflows, and integrations that save
                        time and grow your business efficiently.
                      </p>
                    </td>
                    <!-- Right Image -->
                    <td width="50%" valign="middle" style="padding: 10px">
                    <p style="margin: 0 0 10px 0; font-weight: bold">
                        Automation & Growth
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td>
                <tr>
                  <td
                    style="
                      padding: 20px;
                      font-size: 12px;
                      color: #999999;
                      text-align: center;
                      line-height: 1.4;
                    "
                  >
                    Please do not reply to this email.<br />
                    For inquiries, contact us at
                    <a
                      href="mailto:support@dristig.online"
                      style="color: #4169E1; text-decoration: none"
                      >support@dristig.online</a
                    >
                  </td>
                </tr>
              </td>
              <td
                style="
                  padding: 20px;
                  font-size: 12px;
                  color: #999999;
                  text-align: center;
                "
              >
                You received this email because you showed interest in
                Dristig.<br />
                <a
                  href="https://www.dristig.online"
                  style="color: #999999; text-decoration: none"
                  >Visit our website</a
                >
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
;
`;

const text = `Welcome to Dristig Online!

Hi there,
Discover our premium collection of health and performance supplements, designed to help you achieve your goals faster.
Join thousands of satisfied customers who trust Dristig Online for quality, safety, and results.
Shop Now: https://www.dristig.online

You received this email because you signed up on our website.
Dristig Online | Visit our website: https://www.dristig.online
`;

const { data, error } = await resend.emails.send({
  from,
  to: ["one_man2026@outlook.com"],
  subject: "Hello from Dristig!",
  html: `<strong>It works ! </strong>`,
  text,
  // text: "Welcome! To the Dristig family.",
});

if (error) {
  console.error("Error sending email:", error);
  process.exit(1);
}

console.log("Email sent successfully!");
console.log("Email ID:", data?.id);
