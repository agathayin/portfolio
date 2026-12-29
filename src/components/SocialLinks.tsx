import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { href: site.github, label: "GitHub", Icon: GitHubIcon, external: true },
    { href: site.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
    { href: `mailto:${site.email}`, label: "Email", Icon: MailIcon, external: false },
  ];
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {links.map(({ href, label, Icon, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={external ? "_blank" : "_top"}
          rel={external ? "noopener noreferrer" : undefined}
          className="text-mist transition-colors hover:text-white"
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
