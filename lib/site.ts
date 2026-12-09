// Single place to edit the details that change. Everything else reads from here.

export const site = {
  name: "Zendriq",
  tagline: "AI networking. Coming soon.",
  description:
    "Zendriq is building AI for network engineering — discover the network you have, see how it fits together, and turn intent into configurations you can review before anything ships. Coming soon.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://zendriq.com",
};

export const contacts = [
  { name: "Liam McCabe", email: "liam.mccabe@zendriq.com" },
  { name: "Jeff Vazquez", email: "jeff.vazquez@zendriq.com" },
];
