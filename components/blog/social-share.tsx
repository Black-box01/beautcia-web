'use client';

interface SocialShareProps {
  title: string;
  url: string;
}

const facebookIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-9 9H4v-3h2.5v-2h2v2h2.5v3zm5-6v4h-3v-4h3z" />
  </svg>
);

const twitterIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24-1.635-7.034-6.878-3.492-2.87 7.443-2.117-5.31h-2.917z" />
  </svg>
);

const linkedinIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.697-1.85 3.377-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.06 2.06 0 0 1-2.063-2.065c0-1.156.905-2.063 2.063-2.063 1.156 0 2.063.907 2.063 2.063 0 1.156-.907 2.063-2.063 2.063zm4.672 11.327v-5.572c0-.668-.033-1.222-.53-1.853-.508-.572-1.544-.582-2.677-.582-1.892 0-2.818 1.489-2.818 3.437v5.667H5.417v-6.696c0-.424-.092-.846-.309-1.222a2.57 2.57 0 0 1-.91-.909c-.41-.508-.604-1.16-.593-1.784a3 3 0 0 1-.015-.711q-.001-.386.017-.772c.032-.527.194-.975.503-1.408q.415-.768 1.04-1.43 1.289-1.104 2.917-1.104q2.894 0 2.917 1.424c.024.194.047.403.047.625 0 .22-.009.43-.014.641-.015.641-.001.807-.004 1.515.033 1.489.021 2.533.099 3.237-.031 2.938-.063 5.235-.171 4.977-.309v4.926z" />
  </svg>
);

const whatsappIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.1 3.3C9.1 3.3 4.8 7.2 4.8 16.3c0 2.9.7 5.7 2.1 8 .5.4 1.1.8 1.7 1.1 1.1.2 2.3.1 3.4-.1 1.1-.2 2.1-.4 3.1-.8 1-.4 1.8-1 2.5-.2q1-.5 1.5-1q.3-.2.6-.6c.1-.1.1-.3.1-.5q0-.2-.1-.4q-.2-.5-.7-1-.2-.2-.4-.3q-.3-.1-.5-.2-.5-.3-.8-.5-1-.6-1-1.2l-.1-.3q0-.3.1-.6t.2-.6q.1-.2.3-.3q.1-.2.3-.4q.2-.3.4-.5q.1-.2.3-.4.1-.2.3-.5q.2-.3.2-.5q0-.2.1-.4q.1-.1.1-.2t0-.3c0-.4-.1-.9-.1-1.3-.1-.2-.1-.5-.3-.7-.1-.3-.2-.7-.4-.9-.2-.3-.4-.5-.4-.8-.1-.4-.2-.9-.2-1.4 0-.6-.1-.9-.3-1.3-.1-.3-.1-.6-.3-1c0-.1-.1-.3-.2-.4-.1-.2-.1-.5-.2-.7-.1-.5-.2-1-.2-1.5v-2.5c0-1 .1-2 .3-2.9 0-.4-.1-.8-.2-1.2-.2-.6-.4-1.1-.7-1.6-.3-.7-.4-1.3-.8-2-.1-.2-.3-.5-.3-.7q0-.2-.1-.3-.1-.5-.2-.8-.4-1.5-.4-3-.1-.5-.2-1-.2-1.5v-.8c0-2.7 1.9-4.9 4.5-4.9 2.5 0 4.6 1.7 4.9 4.2 0 .5-.1 1-.1 1.5z" />
  </svg>
);

const mailIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5l6-3z" />
  </svg>
);

export function SocialShare({ title, url }: SocialShareProps) {
  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  };

  return (
    <div className="flex items-center gap-2 pt-6 border-t border-gray-200">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Share:</span>
      <a
        href={shareUrls.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        title="Share on Facebook"
      >
        {facebookIcon}
      </a>
      <a
        href={shareUrls.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg bg-[#1DA1F2] text-white hover:bg-[#0d8bd3] transition-colors"
        title="Share on X (Twitter)"
      >
        {twitterIcon}
      </a>
      <a
        href={shareUrls.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg bg-[#0A66C2] text-white hover:bg-[#004494] transition-colors"
        title="Share on LinkedIn"
      >
        {linkedinIcon}
      </a>
      <a
        href={shareUrls.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="p-2 rounded-lg bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-colors"
        title="Share on WhatsApp"
      >
        {whatsappIcon}
      </a>
    </div>
  );
}
