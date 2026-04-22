import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { Mail } from 'lucide-react';

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/abidshahzad',
    icon: FaGithub,
    desc: '@abidshahzad',
    color: 'hover:text-slate-900 dark:hover:text-white',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/abidshahzad',
    icon: FaLinkedin,
    desc: 'Abid Shahzad',
    color: 'hover:text-blue-600 dark:hover:text-blue-400',
  },
  {
    label: 'Twitter',
    href: 'https://twitter.com/abidshahzad',
    icon: FaTwitter,
    desc: '@abidshahzad',
    color: 'hover:text-sky-500',
  },
  {
    label: 'Email',
    href: 'mailto:abidshahzid42@gmail.com',
    icon: Mail,
    desc: 'abidshahzid42@gmail.com',
    color: 'hover:text-indigo-500',
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/1234567890',
    icon: FaWhatsapp,
    desc: 'Quick Chat',
    color: 'hover:text-green-500',
  },
];

export function SocialLinks() {
  return (
    <div className="space-y-3">
      {socialLinks.map(({ label, href, icon: Icon, desc, color }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto') ? undefined : '_blank'}
          rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
          className={`flex items-center gap-4 glass rounded-xl px-4 py-3 transition-all duration-200 group border border-transparent hover:border-indigo-500/30 ${color}`}
        >
          <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:bg-indigo-500/10 transition-all">
            <Icon className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-900 dark:text-white">{label}</p>
            <p className="text-xs text-slate-500 dark:text-slate-500">{desc}</p>
          </div>
        </a>
      ))}
    </div>
  );
}
