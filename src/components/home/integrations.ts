export type Integration = {
  name: string;
  src: string;
};

// Exported from the homepage's Paper integration strip.
export const integrations: Integration[] = [
  { name: "Oracle", src: "/images/home/integrations/oracle.svg" },
  { name: "SAP", src: "/images/home/integrations/sap.svg" },
  { name: "Salesforce", src: "/images/home/integrations/salesforce.svg" },
  { name: "Microsoft Azure", src: "/images/home/integrations/azure.svg" },
  { name: "Claude", src: "/images/home/integrations/anthropic.svg" },
  { name: "Google Gemini", src: "/images/home/integrations/gemini.svg" },
  { name: "Gmail", src: "/images/home/integrations/gmail.svg" },
  { name: "WhatsApp", src: "/images/home/integrations/whatsapp.svg" },
  { name: "OpenAI", src: "/images/home/integrations/openai.svg" },
  { name: "AWS", src: "/images/home/integrations/aws.svg" },
  { name: "Google Cloud", src: "/images/home/integrations/google-cloud.svg" },
  { name: "Slack", src: "/images/home/integrations/slack.svg" },
  { name: "Zendesk", src: "/images/home/integrations/zendesk.svg" },
  { name: "HubSpot", src: "/images/home/integrations/hubspot.svg" },
];
