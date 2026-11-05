import React from 'react';

export interface FooterLinkItem {
  label: string;
  href: string;
  dataTest?: string;
  ariaCurrent?: 'page';
}

export interface FooterGroup {
  title: string;
  links: FooterLinkItem[];
}

const ABOUT_GROUP: FooterGroup = {
  title: 'Hakkımızda',
  links: [
    { label: 'Kurslar', href: 'https://tr.duolingo.com/courses', dataTest: 'courses-link' },
    { label: 'Misyon', href: 'https://about.duolingo.com' },
    { label: 'Yaklaşım', href: 'https://about.duolingo.com' },
    { label: 'Etkinlik', href: 'https://tr.duolingo.com/efficacy' },
    { label: 'Duolingo El Kitabı', href: 'https://duolingo.com/handbook' },
    { label: 'Araştırma', href: 'https://research.duolingo.com' },
    { label: 'Kariyer', href: 'https://careers.duolingo.com/#careers' },
    { label: 'Mağaza', href: 'https://store.duolingo.com/' },
    { label: 'Basın', href: 'https://press.duolingo.com' },
    { label: 'Yatırımcılar', href: 'https://investors.duolingo.com' },
    { label: 'Bize ulaş', href: 'https://about.duolingo.com#contact' },
  ],
};

const PRODUCTS_GROUP: FooterGroup = {
  title: 'Ürünler',
  links: [
    { label: 'Duolingo', href: 'https://tr.duolingo.com/', ariaCurrent: 'page' },
    { label: 'Duolingo for Schools', href: 'https://schools.duolingo.com' },
    { label: 'Duolingo English Test', href: 'https://englishtest.duolingo.com/tr' },
    { label: 'Podcast', href: 'https://podcast.duolingo.com' },
    { label: 'Duolingo for Business', href: 'https://tr.duolingo.com/business' },
    { label: 'Süper Duolingo', href: 'https://tr.duolingo.com/super' },
    { label: 'Süper Duolingo Hediye Et', href: 'https://tr.duolingo.com/gift' },
    { label: 'Duolingo Max', href: 'https://blog.duolingo.com/duolingo-max/' },
  ],
};

const APPS_GROUP: FooterGroup = {
  title: 'Uygulamalar',
  links: [
    {
      label: 'Android için Duolingo',
      href: 'https://play.google.com/store/apps/details?hl=tr&id=com.duolingo&referrer=utm_source%3Dduolingo.com%26utm_medium%3Dduolingo_web%26utm_content%3Ddownload_button%26utm_campaign%3Dsite_map',
    },
    {
      label: 'iOS için Duolingo',
      href: 'https://itunes.apple.com/tr/app/duolingo-learn-spanish-french/id570060128?mt=8&at=1010lwpr',
    },
  ],
};

const HELP_GROUP: FooterGroup = {
  title: 'Yardım ve destek',
  links: [
    { label: 'Duolingo SSS', href: 'https://tr.duolingo.com/help', dataTest: 'faq-link' },
    { label: 'Schools SSS', href: 'https://duolingoschools.zendesk.com/hc/en-us' },
    { label: 'Duolingo English Test SSS', href: 'https://englishtest.duolingo.com/faq' },
    { label: 'Durum', href: 'https://status.duolingo.com/' },
  ],
};

const PRIVACY_GROUP: FooterGroup = {
  title: 'Gizlilik ve koşullar',
  links: [
    { label: 'Topluluk kuralları', href: 'https://tr.duolingo.com/guidelines' },
    { label: 'Şartlar', href: 'https://tr.duolingo.com/terms' },
    { label: 'Gizlilik', href: 'https://tr.duolingo.com/privacy' },
  ],
};

const SOCIAL_GROUP: FooterGroup = {
  title: 'Sosyal',
  links: [
    { label: 'Blog', href: 'https://blog.duolingo.com' },
    { label: 'Instagram', href: 'https://www.instagram.com/duolingo' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@duolingo' },
    { label: 'Twitter', href: 'https://twitter.com/duolingo' },
    { label: 'YouTube', href: 'https://www.youtube.com/user/duolingo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/duolingo' },
  ],
};

export const SITE_LANGUAGES: FooterLinkItem[] = [
  { label: 'العربية', href: 'https://ar.duolingo.com' },
  { label: 'বাংলা', href: 'https://bn.duolingo.com' },
  { label: 'Čeština', href: 'https://cs.duolingo.com' },
  { label: 'Deutsch', href: 'https://de.duolingo.com' },
  { label: 'Ελληνικά', href: 'https://el.duolingo.com' },
  { label: 'English', href: 'https://en.duolingo.com' },
  { label: 'Español', href: 'https://es.duolingo.com' },
  { label: 'Français', href: 'https://fr.duolingo.com' },
  { label: 'हिंदी', href: 'https://hi.duolingo.com' },
  { label: 'Magyar', href: 'https://hu.duolingo.com' },
  { label: 'Bahasa Indonesia', href: 'https://id.duolingo.com' },
  { label: 'Italiano', href: 'https://it.duolingo.com' },
  { label: '日本語', href: 'https://ja.duolingo.com' },
  { label: 'ಕನ್ನಡ', href: 'https://kn.duolingo.com' },
  { label: '한국어', href: 'https://ko.duolingo.com' },
  { label: 'मराठी', href: 'https://mr.duolingo.com' },
  { label: 'Nederlands', href: 'https://dn.duolingo.com' },
  { label: 'ਪੰਜਾਬੀ', href: 'https://pa.duolingo.com' },
  { label: 'Polski', href: 'https://pl.duolingo.com' },
  { label: 'Português', href: 'https://pt.duolingo.com' },
  { label: 'Română', href: 'https://ro.duolingo.com' },
  { label: 'Русский', href: 'https://ru.duolingo.com' },
  { label: 'svenska', href: 'https://sv.duolingo.com' },
  { label: 'தமிழ்', href: 'https://ta.duolingo.com' },
  { label: 'తెలుగు', href: 'https://te.duolingo.com' },
  { label: 'ภาษาไทย', href: 'https://th.duolingo.com' },
  { label: 'Tagalog', href: 'https://tl.duolingo.com' },
  { label: 'Türkçe', href: 'https://tr.duolingo.com' },
  { label: 'Українською', href: 'https://uk.duolingo.com' },
  { label: 'اُردُو', href: 'https://ur.duolingo.com' },
  { label: 'Tiếng Việt', href: 'https://vi.duolingo.com' },
  { label: '中文', href: 'https://zs.duolingo.com' },
];

const FooterSectionBlock: React.FC<{ group: FooterGroup }> = ({ group }) => (
  <div>
    <div className="text-[#D7FFB8] text-[19px] font-bold leading-[1.4] mb-[12px]">
      {group.title}
    </div>
    <ul className="flex flex-col gap-[10px] m-0 p-0 list-none">
      {group.links.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            data-test={item.dataTest}
            aria-current={item.ariaCurrent}
            className="text-[#A5ED6E] hover:brightness-110 text-[15px] font-bold leading-[22px] no-underline transition-all cursor-pointer"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#58CC02] w-full">
      {/* Desktop (>= 1080px): 5 columns */}
      <div className="hidden lg:grid lg:grid-cols-[repeat(5,178px)] lg:gap-[24px] lg:max-w-[988px] lg:mx-auto lg:pt-[96px] lg:pb-[64px] lg:px-0 break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRODUCTS_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={APPS_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={HELP_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRIVACY_GROUP} />
          <FooterSectionBlock group={SOCIAL_GROUP} />
        </div>
      </div>

      {/* Tablet (768px - 1079px): 3 columns */}
      <div className="hidden md:grid lg:hidden md:grid-cols-[repeat(3,216px)] md:gap-[20px] md:max-w-[768px] md:mx-auto md:py-[64px] md:px-[40px] break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} />
          <FooterSectionBlock group={HELP_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={PRODUCTS_GROUP} />
          <FooterSectionBlock group={PRIVACY_GROUP} />
        </div>
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={APPS_GROUP} />
          <FooterSectionBlock group={SOCIAL_GROUP} />
        </div>
      </div>

      {/* Mobile (< 768px): 1 column */}
      <div className="grid md:hidden grid-cols-[minmax(0,216px)] gap-[20px] max-w-[375px] mx-auto pt-[96px] px-[32px] pb-[64px] break-words">
        <div className="grid content-start gap-[32px]">
          <FooterSectionBlock group={ABOUT_GROUP} />
          <FooterSectionBlock group={PRODUCTS_GROUP} />
          <FooterSectionBlock group={APPS_GROUP} />
          <FooterSectionBlock group={HELP_GROUP} />
          <FooterSectionBlock group={PRIVACY_GROUP} />
          <FooterSectionBlock group={SOCIAL_GROUP} />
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
            <li key={lang.label} className="inline-block my-[8px] mx-[12px]">
              <a
                href={lang.href}
                aria-current="page"
                className="text-[#A5ED6E] hover:brightness-110 text-[13px] font-bold leading-[16px] no-underline transition-all cursor-pointer"
              >
                {lang.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};
