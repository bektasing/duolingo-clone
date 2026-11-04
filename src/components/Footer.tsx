import React from 'react';

interface FooterGroup {
  title: string;
  links: string[];
}

const ABOUT_GROUP: FooterGroup = {
  title: 'Hakkımızda',
  links: [
    'Kurslar',
    'Misyon',
    'Yaklaşım',
    'Etkinlik',
    'Duolingo El Kitabı',
    'Araştırma',
    'Kariyer',
    'Mağaza',
    'Basın',
    'Yatırımcılar',
    'Bize ulaş',
  ],
};

const PRODUCTS_GROUP: FooterGroup = {
  title: 'Ürünler',
  links: [
    'Duolingo',
    'Duolingo for Schools',
    'Duolingo English Test',
    'Podcast',
    'Duolingo for Business',
    'Süper Duolingo',
    'Süper Duolingo Hediye Et',
    'Duolingo Max',
  ],
};

const APPS_GROUP: FooterGroup = {
  title: 'Uygulamalar',
  links: ['Android için Duolingo', 'iOS için Duolingo'],
};

const HELP_GROUP: FooterGroup = {
  title: 'Yardım ve destek',
  links: ['Duolingo SSS', 'Schools SSS', 'Duolingo English Test SSS', 'Durum'],
};

const PRIVACY_GROUP: FooterGroup = {
  title: 'Gizlilik ve koşullar',
  links: ['Topluluk kuralları', 'Şartlar', 'Gizlilik'],
};

const SOCIAL_GROUP: FooterGroup = {
  title: 'Sosyal',
  links: ['Blog', 'Instagram', 'TikTok', 'Twitter', 'YouTube', 'LinkedIn'],
};

const SITE_LANGUAGES: string[] = [
  'العربية',
  'বাংলা',
  'Čeština',
  'Deutsch',
  'Ελληνικά',
  'English',
  'Español',
  'Français',
  'हिंदी',
  'Magyar',
  'Bahasa Indonesia',
  'Italiano',
  '日本語',
  'ಕನ್ನಡ',
  '한국어',
  'मराठी',
  'Nederlands',
  'ਪੰਜਾਬੀ',
  'Polski',
  'Português',
  'Română',
  'Русский',
  'svenska',
  'தமிழ்',
  'తెలుగు',
  'ภาษาไทย',
  'Tagalog',
  'Türkçe',
  'Українською',
  'اُردُو',
  'Tiếng Việt',
  '中文',
];

const FooterSectionBlock: React.FC<{ group: FooterGroup; onPrevent: (e: React.MouseEvent) => void }> = ({
  group,
  onPrevent,
}) => (
  <div>
    <div className="text-[#D7FFB8] text-[19px] font-bold leading-[1.4] mb-[12px]">
      {group.title}
    </div>
    <ul className="flex flex-col gap-[10px] m-0 p-0 list-none">
      {group.links.map((label) => (
        <li key={label}>
          <a
            href="#footer-link"
            onClick={onPrevent}
            className="text-[#A5ED6E] hover:brightness-110 text-[15px] font-bold leading-[22px] no-underline transition-all"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer: React.FC = () => {
  const preventNav = (e: React.MouseEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-[#58CC02] w-full">
      {/* Desktop (>= 1080px): 5 columns */}
      <div className="hidden lg:grid lg:grid-cols-[repeat(5,178px)] lg:gap-[24px] lg:max-w-[988px] lg:mx-auto lg:pt-[96px] lg:pb-[64px] lg:px-0 break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRODUCTS_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={APPS_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={HELP_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRIVACY_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={SOCIAL_GROUP} onPrevent={preventNav} />
        </div>
      </div>

      {/* Tablet (768px - 1079px): 3 columns */}
      <div className="hidden md:grid lg:hidden md:grid-cols-[repeat(3,216px)] md:gap-[20px] md:max-w-[768px] md:mx-auto md:py-[64px] md:px-[40px] break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={HELP_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRODUCTS_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={PRIVACY_GROUP} onPrevent={preventNav} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={APPS_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={SOCIAL_GROUP} onPrevent={preventNav} />
        </div>
      </div>

      {/* Mobile (< 768px): 1 column */}
      <div className="grid md:hidden grid-cols-[minmax(0,216px)] gap-[20px] max-w-[375px] mx-auto pt-[96px] px-[32px] pb-[64px] break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={PRODUCTS_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={APPS_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={HELP_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={PRIVACY_GROUP} onPrevent={preventNav} />
          <FooterSectionBlock group={SOCIAL_GROUP} onPrevent={preventNav} />
        </div>
      </div>

      {/* Divider Line */}
      <hr className="border-t-2 border-[#A5ED6E] border-b-0 m-0" />

      {/* Bottom Language Links */}
      <div className="mx-auto max-w-[375px] pt-[40px] px-[32px] pb-[64px] md:max-w-[768px] md:px-[40px] lg:max-w-[988px] lg:px-0">
        <div className="text-[#D7FFB8] text-[15px] font-bold leading-[22px] mb-[16px]">
          Site dili:
        </div>
        <ul className="m-[-8px_-12px] p-0 list-none">
          {SITE_LANGUAGES.map((lang) => (
            <li key={lang} className="inline-block my-[8px] mx-[12px]">
              <a
                href="#lang"
                onClick={preventNav}
                className="text-[#A5ED6E] hover:brightness-110 text-[13px] font-bold leading-[16px] no-underline transition-all"
              >
                {lang}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
