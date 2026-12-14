import { role } from "@/lib/design/tokens";
import {
  button,
  heading,
  image,
  linkRow,
  section,
  spacer,
  step,
  text,
  topbar,
} from "./factories";
import { newId } from "./ids";
import type { Template } from "./types";

const cardText = { size: 15, lineHeight: 1.5, padBottom: 0 } as const;

/** Rebuilds reference/doctor_invitation_mail_ref.png using DESIGN.md tokens. */
export function createDoctorInvitation(): Template {
  const now = Date.now();
  return {
    id: newId("tpl"),
    name: "Doctor invitation",
    createdAt: now,
    updatedAt: now,
    settings: {
      pageBg: role.pageBg,
      font: "inter",
      preheader:
        "How Manan works for doctors, and the onboarding guide to get you started.",
      title: "Join Manan Wellness and care for patients online",
      lang: "en",
      imageBaseUrl: "",
    },
    sections: [
      section(
        "Top bar",
        [[topbar("Here's how Manan works for doctors, and the guide to get you started.")]],
        { bg: role.pageBg, padTop: 16, padBottom: 16, padX: 16 },
      ),
      section(
        "Hero",
        [
          [
            image("/images/manan-logo.png", "Manan Wellness", {
              width: 70,
              style: { padBottom: 40 },
            }),
            heading("Join Manan Wellness and care for patients online", 1),
            text(
              "A connected mental health and medical care platform. Patients find the right doctor and book a session, online or in person.",
              { size: 18, lineHeight: 1.5, padBottom: 32 },
            ),
            button("Read the onboarding guide"),
          ],
        ],
        { padTop: 40, padBottom: 48 },
      ),
      section(
        "Illustration",
        [
          [
            image("/images/illustration-manan.png", "Two speech bubbles, one blue and one green with a plus sign", {
              width: 600,
              style: { align: "center" },
            }),
          ],
        ],
        { bg: role.illustrationBg, padTop: 0, padBottom: 0, padX: 0 },
      ),
      section(
        "Greeting",
        [
          [
            text("<b>Dear Dr. [Last name],</b>", { color: role.heading, padBottom: 8 }),
            text(
              "I'm [sender name], [role] at Manan Wellness. We're building a team of caring doctors for patients with depression, anxiety, sleep and stress concerns, and we'd love you to be one of them.",
              { padBottom: 0 },
            ),
          ],
        ],
        { padTop: 48, padBottom: 24 },
      ),
      section("Why join heading", [[heading("Why join Manan", 2, { padBottom: 0 })]], {
        padTop: 24,
        padBottom: 24,
      }),
      section(
        "Why join",
        [
          [
            image("/images/icons/person.png", "", { width: 24, style: { padBottom: 16 } }),
            heading("Reach patients", 3, { padBottom: 8 }),
            text("Patients find and book you in the Manan app.", cardText),
          ],
          [
            image("/images/icons/calendar-month.png", "", { width: 24, style: { padBottom: 16 } }),
            heading("Set your schedule", 3, { padBottom: 8 }),
            text("Online, in person, or both.", cardText),
          ],
          [
            image("/images/icons/folder-shared.png", "", { width: 24, style: { padBottom: 16 } }),
            heading("Skip the admin", 3, { padBottom: 8 }),
            text("Bookings and records in one portal.", cardText),
          ],
        ],
        { padTop: 0, padBottom: 48 },
      ),
      section(
        "How it works heading",
        [[heading("How it works", 2, { color: role.headingOnGreen, padBottom: 0 })]],
        { bg: role.band, padTop: 48, padBottom: 24 },
      ),
      section(
        "How it works",
        [
          [
            step("1"),
            heading("Read the guide", 3, { padBottom: 8 }),
            text("What Manan asks of doctors, and [terms or fee model].", cardText),
          ],
          [
            step("2"),
            heading("Share your details", 3, { padBottom: 8 }),
            text("Registration, qualifications and your hours.", cardText),
          ],
          [
            step("3"),
            heading("Start consulting", 3, { padBottom: 8 }),
            text("Once verified, patients can book you.", cardText),
          ],
        ],
        { bg: role.band, padTop: 0, padBottom: 48 },
      ),
      section(
        "Ready",
        [
          [
            heading("Ready when you are", 2, { align: "center", size: 36, padBottom: 16 }),
            text(
              "Everything you need is in the onboarding guide. Have a question first? Message us on WhatsApp.",
              { align: "center", padBottom: 0 },
            ),
          ],
        ],
        { padTop: 48, padBottom: 32 },
      ),
      section(
        "Calls to action",
        [
          [
            button("Join Manan", { fullWidth: true }),
            spacer(12),
            text(
              `<a href="#">Or open mananwellness-alpha.web.app/blog/doctor-onboarding-guide</a>`,
              { size: 13, lineHeight: 1.4, align: "center", padBottom: 0 },
            ),
          ],
          [
            button("Chat on WhatsApp", {
              variant: "secondary",
              arrow: false,
              fullWidth: true,
              icon: "/images/icons/chat-dark.png",
            }),
            spacer(12),
            text(`<a href="#">Or chat with us: [WhatsApp chat link]</a>`, {
              size: 13,
              lineHeight: 1.4,
              align: "center",
              padBottom: 0,
            }),
          ],
        ],
        { padTop: 0, padBottom: 48 },
      ),
      section(
        "Signature",
        [
          [
            text("Warm regards,", { color: role.heading, padBottom: 4 }),
            text("<b>[Sender name]</b>", { color: role.heading, padBottom: 4 }),
            text("[Role], Manan Wellness", { padBottom: 4 }),
            text("[Phone or WhatsApp number for doctors]", { padBottom: 32 }),
            text("Manan Wellness is part of eigenhealthcare. [One fact you can stand behind.]", {
              size: 14,
              lineHeight: 1.5,
              padBottom: 8,
            }),
            text("<b>Patient information on Manan is kept confidential.</b>", {
              size: 14,
              color: role.heading,
              lineHeight: 1.5,
              padBottom: 0,
            }),
          ],
        ],
        { padTop: 24, padBottom: 48 },
      ),
      {
        ...section(
          "Footer brand",
          [
            [image("/images/manan-logo.png", "Manan Wellness", { width: 40, style: { padBottom: 0 } })],
            [text("mananwellness.com", { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 0 })],
          ],
          { bg: role.footerBg, padTop: 32, padBottom: 12, valign: "middle" },
          [10, 90],
        ),
      },
      section(
        "Footer",
        [
          [
            text("[Doctor partnerships email] · [Postal address of the clinic or company]", {
              size: 12,
              color: role.meta,
              lineHeight: 1.5,
              padBottom: 12,
            }),
            linkRow(
              [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ],
              { size: 12, padBottom: 12 },
            ),
            text(
              `You're receiving this because we'd like to invite you to join Manan Wellness as a consulting doctor. <a href="#">Unsubscribe</a>`,
              { size: 12, color: role.meta, lineHeight: 1.5, padBottom: 0 },
            ),
          ],
        ],
        { bg: role.footerBg, padTop: 0, padBottom: 40 },
      ),
    ],
  };
}

export function createBlankTemplate(): Template {
  const now = Date.now();
  return {
    id: newId("tpl"),
    name: "Untitled email",
    createdAt: now,
    updatedAt: now,
    settings: {
      pageBg: role.pageBg,
      font: "inter",
      preheader: "",
      title: "Untitled email",
      lang: "en",
      imageBaseUrl: "",
    },
    sections: [
      section("Hero", [
        [
          image("/images/manan-logo.png", "Manan Wellness", { width: 70, style: { padBottom: 40 } }),
          heading("Write your headline", 1),
          text("Say what this email is and what the reader gets.", {
            size: 18,
            lineHeight: 1.5,
            padBottom: 32,
          }),
          button("Primary action"),
        ],
      ], { padTop: 48, padBottom: 48 }),
    ],
  };
}

