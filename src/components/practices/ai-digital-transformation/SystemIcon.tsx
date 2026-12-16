import Image from "next/image";

export type SystemIconName =
  | "whatsapp"
  | "sheets"
  | "gmail"
  | "saleforce"
  | "oracle"
  | "slack"
  | "sap"
  | "outlook"
  | "map"
  | "hubspot"
  | "teams"
  | "notion"
  | "excel";

const iconSources: Record<SystemIconName, string> = {
  whatsapp: "/images/system-icons/whatsapp.svg",
  sheets: "/images/system-icons/sheets.svg",
  gmail: "/images/system-icons/gmail.svg",
  saleforce: "/images/system-icons/saleforce.svg",
  oracle: "/images/system-icons/oracle.svg",
  slack: "/images/system-icons/slack.svg",
  sap: "/images/system-icons/sap.svg",
  outlook: "/images/system-icons/outlook.svg",
  map: "/images/system-icons/map.svg",
  hubspot: "/images/system-icons/hubspot.svg",
  teams: "/images/system-icons/teams.svg",
  notion: "/images/system-icons/notion.svg",
  excel: "/images/system-icons/excel.svg",
};

const iconNames: Record<SystemIconName, string> = {
  whatsapp: "WhatsApp",
  sheets: "Google Sheets",
  gmail: "Gmail",
  saleforce: "Salesforce",
  oracle: "Oracle",
  slack: "Slack",
  sap: "SAP",
  outlook: "Outlook",
  map: "Map location",
  hubspot: "HubSpot",
  teams: "Microsoft Teams",
  notion: "Notion",
  excel: "Microsoft Excel",
};

export default function SystemIcon({ name }: { name: SystemIconName }) {
  return (
    <Image
      src={iconSources[name]}
      alt=""
      aria-hidden="true"
      width={22}
      height={22}
      className="size-[22px] shrink-0"
    />
  );
}

export function SystemIconList({ icons }: { icons: readonly (SystemIconName | null)[] }) {
  return (
    <ul
      aria-label="Tools and systems"
      className="flex w-full shrink-0 items-center gap-3.5 opacity-85 lg:w-[260px] lg:justify-end lg:gap-5"
    >
      {icons.map((name, index) => (
        name === null ? (
          <li key={`empty-${index}`} aria-hidden="true" className="size-[22px] shrink-0" />
        ) : (
          <li key={`${name}-${index}`} aria-label={iconNames[name]} title={iconNames[name]}>
            <SystemIcon name={name} />
          </li>
        )
      ))}
    </ul>
  );
}
