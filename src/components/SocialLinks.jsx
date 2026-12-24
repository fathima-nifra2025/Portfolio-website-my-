import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { getMailtoHref, handleEmailLinkClick } from '../utils/emailLink';

export function SocialLinks({ variant = 'pills', size = 18 }) {
  const { profile } = portfolioData;

  const items = [
    {
      id: 'email',
      label: 'Email',
      ariaLabel: `Email ${profile.name} at ${profile.email}`,
      href: getMailtoHref(profile.email),
      external: false,
      onClick: (event) => handleEmailLinkClick(event, profile.email),
      icon: Mail,
      title: profile.email,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      ariaLabel: `${profile.name} LinkedIn profile`,
      href: profile.linkedinUrl,
      external: true,
      icon: Linkedin,
      title: 'Open LinkedIn Profile',
    },
    {
      id: 'github',
      label: 'GitHub',
      ariaLabel: `${profile.name} GitHub profile`,
      href: profile.githubUrl,
      external: true,
      icon: Github,
      title: 'Open GitHub Profile',
    },
  ];

  const isChips = variant === 'chips';

  return (
    <>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <motion.a
            key={item.id}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            onClick={item.onClick}
            aria-label={item.ariaLabel}
            title={item.title}
            className={isChips ? 'social-chip' : 'icon-pill'}
            whileHover={{ y: -3, scale: isChips ? 1.03 : 1.08 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          >
            <Icon size={size} />
            {isChips ? <span>{item.label}</span> : null}
          </motion.a>
        );
      })}
    </>
  );
}
