export interface LanguageOption {
  id: string;
  name: string;
  flag: string;
  students: string;
  popular?: boolean;
}

export const AVAILABLE_LANGUAGES: LanguageOption[] = [
  {
    id: 'en',
    name: 'İngilizce',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/bbe17e16aa4a106032d8e3521eaed13e.svg',
    students: '11,4 Mn öğrenci',
    popular: true,
  },
  {
    id: 'de',
    name: 'Almanca',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/c71db846ffab7e0a74bc6971e34ad82e.svg',
    students: '2,39 Mn öğrenci',
    popular: true,
  },
  {
    id: 'fr',
    name: 'Fransızca',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/482fda142ee4abd728ebf4ccce5d3307.svg',
    students: '802 B öğrenci',
    popular: true,
  },
  {
    id: 'es',
    name: 'İspanyolca',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/59a90a2cedd48b751a8fd22014768fd7.svg',
    students: '1,02 Mn öğrenci',
    popular: true,
  },
  {
    id: 'it',
    name: 'İtalyanca',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/635a09df9323279d39934a991edd4510.svg',
    students: '451 B öğrenci',
  },
  {
    id: 'ru',
    name: 'Rusça',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/eadd7804652170c33814a89482f1f353.svg',
    students: '1,36 Mn öğrenci',
  },
  {
    id: 'ko',
    name: 'Korece',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/ec5835ac9f465ff3dad4b1b8725d4314.svg',
    students: '937 B öğrenci',
  },
  {
    id: 'ja',
    name: 'Japonca',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/edea4fa18ff3e7d8c0282de3f102aaed.svg',
    students: '667 B öğrenci',
  },
  {
    id: 'pt',
    name: 'Portekizce',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/27d253ae1272917fc9f4a79459aacd53.svg',
    students: '153 B öğrenci',
  },
  {
    id: 'zh',
    name: 'Çince (Basitleştirilmiş)',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/9905aa3a86fcb9e351b0b3bfaf04d8b9.svg',
    students: '319 B öğrenci',
  },
  {
    id: 'chess',
    name: 'Satranç',
    flag: 'https://d35aaqx5ub95lt.cloudfront.net/vendor/c8bad7c09aaf7bc29ddddc50808adb54.svg',
    students: 'Strateji ve zeka',
  },
];

export type LevelChoice = 'beginner' | 'test';

export type AppScreen =
  | 'landing'
  | 'language-select'
  | 'level-select'
  | 'learning-path'
  | 'lesson';
