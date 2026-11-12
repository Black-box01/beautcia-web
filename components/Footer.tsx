"use client";

import { useState, useEffect } from "react";
import { SOCIAL_LINKS } from "@/data";
import { fetchSiteContentClient, getSettingValue } from "@/lib/cms";
import "./Footer.css";

interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

const DEFAULT_FOOTER = {
  aboutText: 'Your beauty business, simplified. Connect with clients, manage appointments, and grow your business — all from the palm of your hand.',
  copyrightText: 'Beautcia',
  devCreditName: 'Black-Box Tech',
  devCreditUrl: 'https://blackboxtech.online',
  devCreditEmail: 'info@blackboxtech.online',
  devCreditPhone1: '+2348050205349',
  devCreditPhone2: '+2349024787192',
  contactPhone: '0805 519 9229',
  contactEmail: 'beautciaservices@gmail.com',
  contactWhatsApp: '+2348055199229',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.yeka1.beautcia',
  appStoreUrl: 'https://apps.apple.com/us/app/beautcia/id6754828178',
};

const DEFAULT_SOCIAL: Record<string, string> = {};

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  facebook: (
    <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  instagram: (
    <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.072 4.849-.072zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  ),
  x: (
    <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  tiktok: (
    <svg className="footer-social-icon" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
};

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(SOCIAL_LINKS);
  const [footer, setFooter] = useState(DEFAULT_FOOTER);

  useEffect(() => {
    fetchSiteContentClient().then((content) => {
      // Footer settings
      const aboutText = getSettingValue(content.settings, 'footer', 'aboutText');
      const copyrightText = getSettingValue(content.settings, 'footer', 'copyrightText');
      const devCreditName = getSettingValue(content.settings, 'footer', 'devCreditName');
      const devCreditUrl = getSettingValue(content.settings, 'footer', 'devCreditUrl');
      const devCreditEmail = getSettingValue(content.settings, 'footer', 'devCreditEmail');
      const devCreditPhone1 = getSettingValue(content.settings, 'footer', 'devCreditPhone1');
      const devCreditPhone2 = getSettingValue(content.settings, 'footer', 'devCreditPhone2');
      const contactPhone = getSettingValue(content.settings, 'footer', 'contactPhone');
      const contactEmail = getSettingValue(content.settings, 'footer', 'contactEmail');
      const contactWhatsApp = getSettingValue(content.settings, 'footer', 'contactWhatsApp');
      const playStoreUrl = getSettingValue(content.settings, 'footer', 'playStoreUrl');
      const appStoreUrl = getSettingValue(content.settings, 'footer', 'appStoreUrl');
      setFooter({
        aboutText: aboutText || DEFAULT_FOOTER.aboutText,
        copyrightText: copyrightText || DEFAULT_FOOTER.copyrightText,
        devCreditName: devCreditName || DEFAULT_FOOTER.devCreditName,
        devCreditUrl: devCreditUrl || DEFAULT_FOOTER.devCreditUrl,
        devCreditEmail: devCreditEmail || DEFAULT_FOOTER.devCreditEmail,
        devCreditPhone1: devCreditPhone1 || DEFAULT_FOOTER.devCreditPhone1,
        devCreditPhone2: devCreditPhone2 || DEFAULT_FOOTER.devCreditPhone2,
        contactPhone: contactPhone || DEFAULT_FOOTER.contactPhone,
        contactEmail: contactEmail || DEFAULT_FOOTER.contactEmail,
        contactWhatsApp: contactWhatsApp || DEFAULT_FOOTER.contactWhatsApp,
        playStoreUrl: playStoreUrl || DEFAULT_FOOTER.playStoreUrl,
        appStoreUrl: appStoreUrl || DEFAULT_FOOTER.appStoreUrl,
      });

      // Social links
      const socialSettings = content.settings['social'] || [];
      if (socialSettings.length > 0) {
        const socialMap: Record<string, string> = {};
        for (const s of socialSettings) {
          socialMap[s.key] = s.value || '';
        }
        
        // Build social links from CMS, using defaults as fallback
        const links: SocialLink[] = [];
        const platforms = [
          { key: 'facebookUrl', label: 'Facebook', icon: 'facebook' },
          { key: 'instagramUrl', label: 'Instagram', icon: 'instagram' },
          { key: 'xUrl', label: 'X', icon: 'x' },
          { key: 'tiktokUrl', label: 'TikTok', icon: 'tiktok' },
        ];
        
        for (const platform of platforms) {
          const cmsUrl = socialMap[platform.key];
          const defaultLink = SOCIAL_LINKS.find(l => l.icon === platform.icon);
          const href = cmsUrl || defaultLink?.href || '';
          if (href) {
            links.push({ label: platform.label, href, icon: platform.icon });
          }
        }
        
        if (links.length > 0) setSocialLinks(links);
      }
    });
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo-wrapper">
              <img
                src="/logo.png"
                alt="Beautcia"
                className="footer-logo"
              />
              <span className="footer-brand-name">
                {footer.copyrightText.includes('Beautcia') ? (
                  <>Beaut<span className="footer-brand-highlight">cia</span></>
                ) : (
                  footer.copyrightText
                )}
              </span>
            </div>
            <p className="footer-description">
              {footer.aboutText}
            </p>
          </div>

          {/* Social */}
          <div className="footer-social">
            <h3 className="footer-heading">Follow Us</h3>
            <div className="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="footer-social-link"
                >
                  {SOCIAL_ICONS[social.icon]}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3 className="footer-heading">Contact Us</h3>
            <div className="footer-contact-details">
              <a href={`tel:${footer.contactPhone}`} className="footer-contact-item">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="16" height="16">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                {footer.contactPhone}
              </a>
              <a href={`mailto:${footer.contactEmail}`} className="footer-contact-item">
                <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="16" height="16">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                {footer.contactEmail}
              </a>
            </div>
          </div>

          {/* Download */}
          <div className="footer-download">
            <h3 className="footer-heading">Download</h3>
            <div className="footer-download-links">
              <a
                href={footer.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-download-link"
              >
                Google Play
              </a>
              <a
                href={footer.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-download-link"
              >
                App Store
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="footer-divider">
          <p className="footer-copyright">
            &copy; {currentYear} {footer.copyrightText}. All rights reserved.
          </p>
          <div className="footer-legal-links">
            <a href="/about" className="footer-legal-link">
              About Us
            </a>
            <a href="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </a>
            <a href="/terms-of-service" className="footer-legal-link">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Developer Credit */}
        <div style={{ textAlign: 'center', padding: '16px 0 8px' }}>
          <p style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 500, margin: 0 }}>
            Designed and Developed by{' '}
            <a href={footer.devCreditUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'underline', fontWeight: 600 }}>
              {footer.devCreditName}
            </a>
            {' | '}
            <a href={footer.devCreditUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'underline', fontWeight: 600 }}>
              {footer.devCreditUrl.replace('https://', '')}
            </a>
            {' | '}
            <a href={`mailto:${footer.devCreditEmail}?subject=${encodeURIComponent('Inquiry from Beautcia')}&body=${encodeURIComponent(`Hello ${footer.devCreditName},

We are reaching out regarding a project. We would love to discuss how you can help us.

Thank you.`)}`} style={{ color: '#fff', textDecoration: 'underline', fontWeight: 600 }}>
              {footer.devCreditEmail}
            </a>
            {' | '}
            <a href={`tel:${footer.devCreditPhone1}`} style={{ color: '#fff', textDecoration: 'underline', fontWeight: 600 }}>
              {footer.devCreditPhone1}
            </a>
            {', '}
            <a href={`tel:${footer.devCreditPhone2}`} style={{ color: '#fff', textDecoration: 'underline', fontWeight: 600 }}>
              {footer.devCreditPhone2}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
