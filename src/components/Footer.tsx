import Image from "next/image";
import Link from "next/link";

type FooterLink = {
  label: string;
  /**
   * Internal path or external URL. Leave undefined while the destination is
   * unconfirmed: the item then renders as plain text, not a link.
   */
  href?: string;
};

// Internal paths reuse the provisional routes already used in the navbar.
// Every item without an href still needs a confirmed destination.
const COLUMNS: { heading: string; links: FooterLink[] }[] = [
  {
    heading: "What we do",
    links: [
      { label: "AI and digital transformation" },
      { label: "Growth and performance marketing" },
      { label: "Products and platforms" },
      { label: "Creative technology and content" },
    ],
  },
  {
    heading: "Products",
    links: [{ label: "Woosh", href: "/products/woosh" }, { label: "Studio" }],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Writing", href: "/writing" },
      { label: "Careers" },
    ],
  },
  {
    heading: "Follow",
    links: [{ label: "LinkedIn" }, { label: "Instagram" }, { label: "X" }],
  },
];

const LEGAL_LINKS: FooterLink[] = [{ label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }, { label: "Cookies", href: "/cookies" }];

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function FooterItem({ link, hoverClassName }: { link: FooterLink; hoverClassName: string }) {
  if (!link.href) return <span>{link.label}</span>;

  const className = `transition ${hoverClassName} ${focusRing}`;
  if (link.href.startsWith("http")) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#1C1C21] bg-black">
      <div className="mx-auto max-w-[1440px] px-6 pb-10 pt-14 lg:px-[120px] lg:pt-14">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="w-[260px] shrink-0">
            <Link href="/" aria-label="Neukleos home" className={`inline-block ${focusRing}`}>
              <Image src="/images/logo.png" alt="" width={111} height={40} className="h-10 w-[111px]" />
            </Link>
            <p className="mt-4 max-w-[260px] text-[13px] leading-5 text-[#8E8E93]">
              We rebuild products, operations, creative and performance marketing with AI at the
              core. Lagos and London.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-4 lg:gap-20">
            {COLUMNS.map((column) => (
              <div key={column.heading} className="lg:w-[140px]">
                <h2 className="mb-4 text-[13px] font-medium leading-4 text-[#F5F5F7]">{column.heading}</h2>
                <ul className="space-y-3 text-[13px] font-normal leading-4 text-[#8E8E93]">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterItem link={link} hoverClassName="hover:text-white" />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1C1C21] pt-6 text-[12px] leading-4 text-[#8E8E93] sm:flex-row sm:items-center">
          <p>© 2027 Neukleos</p>
          <ul aria-label="Legal" className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <FooterItem link={link} hoverClassName="hover:text-neutral-300" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
