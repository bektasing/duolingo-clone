import React, { useState } from 'react';
import { LanguageOption } from '../types/flow';

interface LessonSessionScreenProps {
  selectedLanguage: LanguageOption;
  initialHearts?: number;
  onExit: () => void;
  onComplete: (remainingHearts: number, earnedXp: number) => void;
}

type QuestionType = 'image-choice' | 'word-bank';

interface ImageOption {
  id: string;
  label: string;
  illustration: 'apple' | 'coffee' | 'water' | 'bread' | 'milk' | 'tea';
}

interface LessonQuestion {
  id: string;
  type: QuestionType;
  badge: string;
  prompt: string;
  // For image-choice
  options?: ImageOption[];
  correctOptionId?: string;
  correctDisplayAnswer: string;
  // For word-bank
  sourceSentence?: string;
  wordBank?: string[];
  correctSentence?: string[];
}

const INITIAL_QUESTIONS: LessonQuestion[] = [
  {
    id: 'q1',
    type: 'image-choice',
    badge: 'YENİ KELİME',
    prompt: "Hangisi 'elma' demek?",
    options: [
      { id: 'apple', label: 'apple', illustration: 'apple' },
      { id: 'coffee', label: 'coffee', illustration: 'coffee' },
      { id: 'water', label: 'water', illustration: 'water' },
      { id: 'bread', label: 'bread', illustration: 'bread' },
    ],
    correctOptionId: 'apple',
    correctDisplayAnswer: 'apple',
  },
  {
    id: 'q2',
    type: 'image-choice',
    badge: 'KELİME EŞLEŞTİRME',
    prompt: "Hangisi 'kahve' demek?",
    options: [
      { id: 'milk', label: 'milk', illustration: 'milk' },
      { id: 'coffee', label: 'coffee', illustration: 'coffee' },
      { id: 'tea', label: 'tea', illustration: 'tea' },
      { id: 'water', label: 'water', illustration: 'water' },
    ],
    correctOptionId: 'coffee',
    correctDisplayAnswer: 'coffee',
  },
  {
    id: 'q3',
    type: 'word-bank',
    badge: 'ÇEVİRİ EGZERSİZİ',
    prompt: 'Şunun çevirisini yazın',
    sourceSentence: 'Hello, coffee please!',
    wordBank: ['Merhaba,', 'kahve', 'lütfen!', 'elma', 'su'],
    correctSentence: ['Merhaba,', 'kahve', 'lütfen!'],
    correctDisplayAnswer: 'Merhaba, kahve lütfen!',
  },
];

type AnswerStatus = 'idle' | 'correct' | 'wrong';

export const LessonSessionScreen: React.FC<LessonSessionScreenProps> = ({
  initialHearts = 5,
  onExit,
  onComplete,
}) => {
  const [questions] = useState<LessonQuestion[]>(INITIAL_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [hearts, setHearts] = useState<number>(initialHearts);
  const [heartLostAnim, setHeartLostAnim] = useState<boolean>(false);

  // Selection states
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<number[]>([]); // indices into currentQuestion.wordBank

  // Feedback & completion states
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>('idle');
  const [completedSteps, setCompletedSteps] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [isLessonComplete, setIsLessonComplete] = useState<boolean>(false);

  const currentQuestion = questions[currentIndex];
  const progressPercent = isLessonComplete
    ? 100
    : Math.round((completedSteps / questions.length) * 100);

  const hasSelection =
    currentQuestion.type === 'image-choice'
      ? selectedOptionId !== null
      : selectedWords.length > 0;

  const handleWordClick = (wordIndex: number) => {
    if (answerStatus !== 'idle') return;
    if (selectedWords.includes(wordIndex)) {
      setSelectedWords(selectedWords.filter((idx) => idx !== wordIndex));
    } else {
      setSelectedWords([...selectedWords, wordIndex]);
    }
  };

  const handleCheckAnswer = () => {
    if (!hasSelection || answerStatus !== 'idle') return;

    let isCorrect = false;

    if (currentQuestion.type === 'image-choice') {
      isCorrect = selectedOptionId === currentQuestion.correctOptionId;
    } else if (currentQuestion.type === 'word-bank' && currentQuestion.wordBank) {
      const userAnswer = selectedWords.map((i) => currentQuestion.wordBank![i]).join(' ');
      const targetAnswer = (currentQuestion.correctSentence || []).join(' ');
      isCorrect = userAnswer === targetAnswer;
    }

    setCompletedSteps((prev) => Math.min(questions.length, prev + 1));

    if (isCorrect) {
      setAnswerStatus('correct');
      setCorrectCount((prev) => prev + 1);
    } else {
      setAnswerStatus('wrong');
      setHearts((prev) => Math.max(0, prev - 1));
      setHeartLostAnim(true);
      setTimeout(() => setHeartLostAnim(false), 900);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setSelectedWords([]);
      setAnswerStatus('idle');
    } else {
      setIsLessonComplete(true);
    }
  };

  const renderIllustration = (type: ImageOption['illustration']) => {
    switch (type) {
      case 'apple':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            {/* Shadow */}
            <ellipse cx="48" cy="84" rx="24" ry="5" fill="#E5E5E5" />
            {/* Stem */}
            <path
              d="M48 26 C48 18, 53 14, 56 12"
              stroke="#8B5A2B"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Leaf */}
            <path
              d="M49 23 C56 14, 70 16, 66 26 C62 32, 53 28, 49 23 Z"
              fill="#58CC02"
            />
            {/* Apple Body */}
            <path
              d="M48 27 C34 24, 20 34, 22 54 C24 72, 36 80, 44 80 C46 80, 47 79, 48 79 C49 79, 50 80, 52 80 C60 80, 72 72, 74 54 C76 34, 62 24, 48 27 Z"
              fill="#FF4B4B"
            />
            {/* Shine */}
            <path
              d="M31 40 C29 47, 30 55, 33 60"
              stroke="#FF8585"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        );
      case 'coffee':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            <ellipse cx="46" cy="84" rx="28" ry="5" fill="#E5E5E5" />
            {/* Steam */}
            <path
              d="M38 16 Q34 22 38 28 M50 14 Q46 20 50 26"
              stroke="#AFAFAF"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Cup Handle */}
            <path
              d="M66 40 H74 A8 8 0 0 1 82 48 V54 A8 8 0 0 1 74 62 H66"
              stroke="#CE82FF"
              strokeWidth="6"
              fill="none"
            />
            {/* Cup Body */}
            <path
              d="M22 34 H70 V56 C70 69, 59 76, 46 76 C33 76, 22 69, 22 56 V34 Z"
              fill="#CE82FF"
            />
            {/* Coffee Surface */}
            <ellipse cx="46" cy="34" rx="24" ry="6" fill="#6F4E37" />
            <ellipse cx="46" cy="34" rx="24" ry="6" stroke="#DDB1FF" strokeWidth="3" fill="none" />
            {/* Saucer */}
            <rect x="18" y="74" width="56" height="6" rx="3" fill="#B965F0" />
          </svg>
        );
      case 'water':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            <ellipse cx="48" cy="84" rx="22" ry="5" fill="#E5E5E5" />
            {/* Glass Outline & Fill */}
            <path d="M26 20 H70 L64 78 H32 L26 20 Z" fill="#DDF4FF" />
            <path d="M28 36 Q48 40 68 36 L64 78 H32 L28 36 Z" fill="#1CB0F6" />
            <path
              d="M26 20 H70 L64 78 H32 L26 20 Z"
              stroke="#84D8FF"
              strokeWidth="4"
              strokeLinejoin="round"
              fill="none"
            />
            {/* Glass Shine */}
            <line
              x1="34"
              y1="28"
              x2="37"
              y2="68"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        );
      case 'bread':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            <ellipse cx="48" cy="84" rx="28" ry="5" fill="#E5E5E5" />
            {/* Crust */}
            <path
              d="M22 44 C16 44, 14 30, 26 26 C36 22, 60 22, 70 26 C82 30, 80 44, 74 44 L72 74 C72 77, 69 78, 65 78 H31 C27 78, 24 77, 24 74 L22 44 Z"
              fill="#D9822B"
            />
            {/* Inner Soft Bread */}
            <path
              d="M28 44 C24 44, 22 33, 31 30 C40 27, 56 27, 65 30 C74 33, 72 44, 68 44 L66 72 H30 L28 44 Z"
              fill="#FFE4B5"
            />
          </svg>
        );
      case 'milk':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            <ellipse cx="48" cy="84" rx="22" ry="5" fill="#E5E5E5" />
            <polygon points="30,32 48,16 66,32" fill="#84D8FF" />
            <rect x="30" y="32" width="36" height="46" rx="3" fill="#FFFFFF" stroke="#84D8FF" strokeWidth="3.5" />
            <rect x="30" y="46" width="36" height="16" fill="#1CB0F6" />
            <circle cx="48" cy="54" r="4" fill="#FFFFFF" />
          </svg>
        );
      case 'tea':
        return (
          <svg viewBox="0 0 96 96" className="w-[84px] h-[84px]">
            <ellipse cx="46" cy="84" rx="26" ry="5" fill="#E5E5E5" />
            <path
              d="M64 44 H72 A7 7 0 0 1 79 51 V55 A7 7 0 0 1 72 62 H64"
              stroke="#58CC02"
              strokeWidth="5.5"
              fill="none"
            />
            <path
              d="M24 38 H68 V56 C68 68, 58 75, 46 75 C34 75, 24 68, 24 56 V38 Z"
              fill="#58CC02"
            />
            {/* Tea Bag Tag */}
            <line x1="54" y1="38" x2="58" y2="50" stroke="#FFFFFF" strokeWidth="2" />
            <rect x="53" y="50" width="10" height="12" rx="2" fill="#FFC800" />
            <rect x="20" y="74" width="52" height="5" rx="2.5" fill="#46A302" />
          </svg>
        );
    }
  };

  // ===========================================================================
  // LESSON COMPLETE VIEW ("Ders Tamamlandı! +10 XP")
  // ===========================================================================
  if (isLessonComplete) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="min-h-screen bg-white text-[#4B4B4B] font-duo flex flex-col justify-between select-none">
        {/* Top 100% Progress Bar */}
        <header className="max-w-[1000px] w-full mx-auto px-[24px] pt-[28px] flex items-center gap-[20px]">
          <div className="flex-1 h-[16px] bg-[#E5E5E5] rounded-full overflow-hidden relative">
            <div className="h-full w-full bg-[#58CC02] rounded-full transition-all duration-500 relative">
              <div className="absolute top-[3px] left-[8px] right-[8px] h-[4px] bg-[#78D82B] rounded-full" />
            </div>
          </div>
        </header>

        {/* Center Celebration Content */}
        <main className="flex-1 flex flex-col items-center justify-center px-[24px] py-[32px] text-center max-w-[540px] mx-auto w-full">
          {/* Duo & Golden Trophy Illustration */}
          <div className="relative w-[160px] h-[160px] mb-[24px] flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-full h-full">
              {/* Confetti sparkles */}
              <circle cx="28" cy="36" r="5" fill="#FFC800" />
              <circle cx="134" cy="40" r="6" fill="#58CC02" />
              <circle cx="22" cy="105" r="4" fill="#1CB0F6" />
              <circle cx="138" cy="102" r="5" fill="#FF4B4B" />
              <ellipse cx="80" cy="144" rx="46" ry="8" fill="#E5E5E5" />
              {/* Trophy Cup */}
              <path
                d="M50 34 H110 V66 C110 86, 96 100, 80 100 C64 100, 50 86, 50 66 V34 Z"
                fill="#FFC800"
              />
              <path
                d="M50 42 H36 A12 12 0 0 0 36 66 H50 M110 42 H124 A12 12 0 0 1 124 66 H110"
                stroke="#FF9600"
                strokeWidth="7"
                fill="none"
              />
              <rect x="70" y="100" width="20" height="24" fill="#FF9600" />
              <rect x="54" y="122" width="52" height="14" rx="5" fill="#FFC800" />
              {/* White Star on Trophy */}
              <polygon
                points="80,46 84.5,56 95.5,57.5 87.5,65 89.5,76 80,70.5 70.5,76 72.5,65 64.5,57.5 75.5,56"
                fill="#FFFFFF"
              />
            </svg>
          </div>

          <h1
            data-test="lesson-complete-title"
            className="font-feather text-[32px] sm:text-[36px] text-[#FFC800] leading-[1.2] m-0 mb-[8px]"
          >
            Ders Tamamlandı! +10 XP
          </h1>
          <p className="text-[#777777] text-[17px] font-bold m-0 mb-[32px]">
            Harika bir iş çıkardın! Bugünkü ilk dersini başarıyla tamamladın.
          </p>

          {/* 3 Stat Cards */}
          <div className="grid grid-cols-3 gap-[14px] w-full">
            {/* XP Card */}
            <div className="bg-[#FFC800] rounded-[16px] p-[3px]">
              <div className="text-white font-extrabold text-[11px] tracking-[0.8px] uppercase py-[5px]">
                TOPLAM XP
              </div>
              <div className="bg-white rounded-[13px] py-[14px] flex items-center justify-center gap-[6px]">
                <svg viewBox="0 0 24 24" className="w-[22px] h-[22px]">
                  <polygon points="13,2 4,14 11,14 10,22 20,10 13,10" fill="#FFC800" />
                </svg>
                <span className="font-feather text-[20px] text-[#FFC800]">+10 XP</span>
              </div>
            </div>

            {/* Accuracy Card */}
            <div className="bg-[#58CC02] rounded-[16px] p-[3px]">
              <div className="text-white font-extrabold text-[11px] tracking-[0.8px] uppercase py-[5px]">
                DOĞRULUK
              </div>
              <div className="bg-white rounded-[13px] py-[14px] flex items-center justify-center gap-[6px]">
                <span className="font-feather text-[20px] text-[#58CC02]">%{accuracy}</span>
              </div>
            </div>

            {/* Hearts Card */}
            <div className="bg-[#FF4B4B] rounded-[16px] p-[3px]">
              <div className="text-white font-extrabold text-[11px] tracking-[0.8px] uppercase py-[5px]">
                KALAN CAN
              </div>
              <div className="bg-white rounded-[13px] py-[14px] flex items-center justify-center gap-[6px]">
                <svg viewBox="0 0 28 28" className="w-[20px] h-[20px]">
                  <path
                    d="M14 24.5C14 24.5 3.5 17.8 3.5 10.2C3.5 6.4 6.5 3.5 10 3.5C12.1 3.5 13.5 4.6 14 5.8C14.5 4.6 15.9 3.5 18 3.5C21.5 3.5 24.5 6.4 24.5 10.2C24.5 17.8 14 24.5 14 24.5Z"
                    fill="#FF4B4B"
                  />
                </svg>
                <span className="font-feather text-[20px] text-[#FF4B4B]">{hearts}</span>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Footer with DEVAM ET */}
        <footer className="w-full border-t-2 border-[#E5E5E5] bg-white py-[24px] px-[24px]">
          <div className="max-w-[1000px] mx-auto flex items-center justify-end">
            <button
              type="button"
              data-test="lesson-complete-continue"
              onClick={() => onComplete(hearts, 10)}
              className="btn-duo-green w-full sm:w-auto min-w-[180px] px-[36px]"
            >
              <span>DEVAM ET</span>
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // ===========================================================================
  // ACTIVE QUESTION VIEW
  // ===========================================================================
  return (
    <div className="min-h-screen bg-white text-[#4B4B4B] font-duo flex flex-col justify-between select-none">
      {/* =====================================================================
          1. TOP HEADER BAR (Exit X + Green Progress Bar + Hearts)
      ===================================================================== */}
      <header className="max-w-[1000px] w-full mx-auto px-[20px] sm:px-[32px] pt-[28px] sm:pt-[40px] pb-[16px] flex items-center gap-[18px] sm:gap-[24px]">
        {/* Exit (X) Button */}
        <button
          type="button"
          onClick={onExit}
          data-test="lesson-exit-btn"
          aria-label="Dersten çık"
          className="text-[#AFAFAF] hover:text-[#777777] transition-colors bg-transparent border-0 p-[4px] cursor-pointer flex items-center justify-center"
        >
          <svg viewBox="0 0 24 24" className="w-[26px] h-[26px]" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Bright Green Progress Bar */}
        <div className="flex-1 h-[16px] bg-[#E5E5E5] rounded-full overflow-hidden relative">
          <div
            data-test="lesson-progress-bar"
            className="h-full bg-[#58CC02] rounded-full transition-all duration-500 ease-out relative"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          >
            {/* Glossy top highlight */}
            <div className="absolute top-[3px] left-[8px] right-[8px] h-[4px] bg-[#78D82B] rounded-full opacity-90" />
          </div>
        </div>

        {/* User Hearts (Red Heart Icon + Count) */}
        <div
          data-test="lesson-hearts"
          className={`relative flex items-center gap-[6px] transition-transform duration-300 ${
            heartLostAnim ? 'scale-125 animate-bounce' : 'scale-100'
          }`}
        >
          <svg viewBox="0 0 28 28" className="w-[28px] h-[28px]">
            <path
              d="M14 24.5C14 24.5 3.5 17.8 3.5 10.2C3.5 6.4 6.5 3.5 10 3.5C12.1 3.5 13.5 4.6 14 5.8C14.5 4.6 15.9 3.5 18 3.5C21.5 3.5 24.5 6.4 24.5 10.2C24.5 17.8 14 24.5 14 24.5Z"
              fill="#FF4B4B"
            />
            <circle cx="9.5" cy="8.5" r="2" fill="#FF7878" />
          </svg>
          <span className="font-extrabold text-[17px] text-[#FF4B4B]">{hearts}</span>

          {/* Animated -1 Heart Loss Indicator */}
          {heartLostAnim && (
            <span className="absolute -bottom-[22px] right-0 font-extrabold text-[14px] text-[#EA2B2B] animate-ping">
              -1
            </span>
          )}
        </div>
      </header>

      {/* =====================================================================
          2. MIDDLE AREA: QUESTION CONTENT
      ===================================================================== */}
      <main className="flex-1 flex flex-col justify-center max-w-[640px] w-full mx-auto px-[20px] sm:px-[24px] py-[20px]">
        {/* Badge */}
        <div className="flex items-center gap-[8px] mb-[8px]">
          <span className="inline-flex items-center gap-[6px] text-[#CE82FF] font-extrabold text-[13px] tracking-[0.8px] uppercase">
            <span className="w-[10px] h-[10px] rounded-full bg-[#CE82FF] inline-block" />
            {currentQuestion.badge}
          </span>
        </div>

        {/* Large Bold Question Prompt */}
        <h1
          data-test="question-prompt"
          className="font-feather text-[26px] sm:text-[32px] text-[#3C3C3C] leading-[1.25] m-0 mb-[28px]"
        >
          {currentQuestion.prompt}
        </h1>

        {/* TYPE A: VISUAL IMAGE MATCHING (4 ILLUSTRATED 3D CARDS) */}
        {currentQuestion.type === 'image-choice' && currentQuestion.options && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[14px] sm:gap-[16px]">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  data-test={`option-${option.id}`}
                  disabled={answerStatus !== 'idle'}
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`group flex flex-col items-center justify-between p-[16px] sm:p-[18px] rounded-[16px] border-2 transition-all cursor-pointer min-h-[195px] ${
                    isSelected
                      ? 'bg-[#DDF4FF] border-[#84D8FF] shadow-[0_4px_0_#84D8FF] translate-y-0'
                      : 'bg-white border-[#E5E5E5] shadow-[0_4px_0_#E5E5E5] hover:bg-[#F7F7F7] active:translate-y-[2px] active:shadow-[0_2px_0_#E5E5E5]'
                  }`}
                >
                  <div className="flex-1 flex items-center justify-center py-[8px]">
                    {renderIllustration(option.illustration)}
                  </div>

                  <div className="w-full flex items-center justify-between mt-[12px]">
                    <span
                      className={`font-bold text-[16px] ${
                        isSelected ? 'text-[#1899D6]' : 'text-[#4B4B4B]'
                      }`}
                    >
                      {option.label}
                    </span>
                    <span
                      className={`w-[26px] h-[26px] rounded-[8px] border-2 text-[13px] font-extrabold flex items-center justify-center ${
                        isSelected
                          ? 'border-[#84D8FF] text-[#1899D6] bg-white'
                          : 'border-[#E5E5E5] text-[#AFAFAF] bg-white'
                      }`}
                    >
                      {index + 1}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* TYPE B: TAP TO TRANSLATE (WORD BANK) */}
        {currentQuestion.type === 'word-bank' && currentQuestion.wordBank && (
          <div className="flex flex-col">
            {/* Character + Speech Bubble */}
            <div className="flex items-center gap-[18px] mb-[28px]">
              <div className="w-[84px] h-[84px] flex-shrink-0">
                <svg viewBox="0 0 120 120" className="w-full h-full">
                  <ellipse cx="60" cy="112" rx="34" ry="6" fill="#E5E5E5" />
                  <path
                    d="M25 60 C25 28, 95 28, 95 60 C95 90, 82 104, 60 104 C38 104, 25 90, 25 60 Z"
                    fill="#58CC02"
                  />
                  <ellipse cx="60" cy="83" rx="22" ry="15" fill="#89E219" />
                  <circle cx="46" cy="52" r="14" fill="#89E219" />
                  <circle cx="74" cy="52" r="14" fill="#89E219" />
                  <circle cx="46" cy="52" r="10.5" fill="#FFFFFF" />
                  <circle cx="74" cy="52" r="10.5" fill="#FFFFFF" />
                  <circle cx="48" cy="52" r="5" fill="#4B4B4B" />
                  <circle cx="72" cy="52" r="5" fill="#4B4B4B" />
                  <path d="M54 57 Q60 53 66 57 L60 66 Z" fill="#FF9600" />
                </svg>
              </div>

              {/* Speech Bubble */}
              <div className="relative bg-white border-2 border-[#E5E5E5] rounded-[16px] px-[20px] py-[14px] flex items-center gap-[12px]">
                <svg viewBox="0 0 24 24" className="w-[24px] h-[24px] text-[#1CB0F6] flex-shrink-0" fill="currentColor">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
                </svg>
                <span className="font-bold text-[18px] text-[#4B4B4B]">
                  {currentQuestion.sourceSentence}
                </span>
              </div>
            </div>

            {/* Selected Words Target Line */}
            <div className="min-h-[68px] border-t-2 border-b-2 border-[#E5E5E5] py-[12px] px-[4px] mb-[28px] flex flex-wrap items-center gap-[10px]">
              {selectedWords.length === 0 && (
                <span className="text-[#AFAFAF] text-[15px] font-semibold">
                  Cümleyi oluşturmak için aşağıdaki kelimelere dokunun...
                </span>
              )}
              {selectedWords.map((wordIndex) => (
                <button
                  key={`selected-${wordIndex}`}
                  type="button"
                  disabled={answerStatus !== 'idle'}
                  onClick={() => handleWordClick(wordIndex)}
                  className="bg-white border-2 border-[#E5E5E5] shadow-[0_3px_0_#E5E5E5] active:translate-y-[2px] px-[16px] py-[10px] rounded-[14px] font-bold text-[16px] text-[#4B4B4B] cursor-pointer"
                >
                  {currentQuestion.wordBank![wordIndex]}
                </button>
              ))}
            </div>

            {/* Word Bank Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-[10px]">
              {currentQuestion.wordBank.map((word, idx) => {
                const isUsed = selectedWords.includes(idx);
                return (
                  <button
                    key={`bank-${idx}`}
                    type="button"
                    data-test={`word-bank-${idx}`}
                    disabled={isUsed || answerStatus !== 'idle'}
                    onClick={() => handleWordClick(idx)}
                    className={`px-[16px] py-[10px] rounded-[14px] font-bold text-[16px] border-2 transition-all ${
                      isUsed
                        ? 'bg-[#E5E5E5] border-[#E5E5E5] text-transparent cursor-default select-none'
                        : 'bg-white border-[#E5E5E5] shadow-[0_3px_0_#E5E5E5] hover:bg-[#F7F7F7] active:translate-y-[2px] text-[#4B4B4B] cursor-pointer'
                    }`}
                  >
                    {word}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* =====================================================================
          3. STICKY BOTTOM FOOTER (Smooth Color Transitions on Check)
      ===================================================================== */}
      <footer
        data-test="lesson-footer"
        className={`w-full border-t-2 transition-colors duration-300 ease-in-out py-[24px] sm:py-[28px] px-[20px] sm:px-[32px] ${
          answerStatus === 'correct'
            ? 'bg-[#d7ffb8] border-[#b8f28b]'
            : answerStatus === 'wrong'
            ? 'bg-[#ffdfe0] border-[#ffc1c1]'
            : 'bg-white border-[#E5E5E5]'
        }`}
      >
        <div className="max-w-[1000px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-[16px]">
          {/* Left Feedback Area */}
          <div className="flex items-center gap-[16px] w-full sm:w-auto">
            {answerStatus === 'correct' && (
              <>
                <div className="w-[64px] h-[64px] rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-[36px] h-[36px] text-[#58CC02]" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3.5"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <div
                    data-test="feedback-title"
                    className="font-feather text-[24px] text-[#58A700] leading-tight"
                  >
                    Harika!
                  </div>
                  <div className="text-[#58A700] font-bold text-[15px]">
                    Doğru cevap verdin, böyle devam et!
                  </div>
                </div>
              </>
            )}

            {answerStatus === 'wrong' && (
              <>
                <div className="w-[64px] h-[64px] rounded-full bg-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <svg viewBox="0 0 24 24" className="w-[36px] h-[36px] text-[#EA2B2B]" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3.5"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
                <div>
                  <div
                    data-test="feedback-title"
                    className="font-feather text-[22px] text-[#EA2B2B] leading-tight"
                  >
                    Doğru cevap: {currentQuestion.correctDisplayAnswer}
                  </div>
                  <div className="text-[#EA2B2B] font-bold text-[14px]">
                    1 can kaybettin, bir sonraki soruda dikkatli ol!
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Action Button */}
          <div className="w-full sm:w-auto flex justify-end">
            {answerStatus === 'idle' && (
              <button
                type="button"
                data-test="check-answer-btn"
                disabled={!hasSelection}
                onClick={handleCheckAnswer}
                className={
                  hasSelection
                    ? 'btn-duo-green w-full sm:w-auto min-w-[165px] px-[32px]'
                    : 'w-full sm:w-auto min-w-[165px] h-[50px] px-[32px] rounded-2xl bg-[#E5E5E5] text-[#AFAFAF] font-extrabold text-[15px] tracking-[0.8px] uppercase border-0 cursor-not-allowed select-none'
                }
              >
                <span>KONTROL ET</span>
              </button>
            )}

            {answerStatus === 'correct' && (
              <button
                type="button"
                data-test="next-question-btn"
                onClick={handleNextQuestion}
                className="btn-duo-green w-full sm:w-auto min-w-[165px] px-[32px]"
              >
                <span>DEVAM ET</span>
              </button>
            )}

            {answerStatus === 'wrong' && (
              <button
                type="button"
                data-test="got-it-btn"
                onClick={handleNextQuestion}
                className="w-full sm:w-auto min-w-[165px] h-[50px] px-[32px] rounded-2xl bg-[#FF4B4B] hover:bg-[#FF5C5C] shadow-[0_4px_0_#EA2B2B] active:translate-y-[2px] active:shadow-[0_2px_0_#EA2B2B] text-white font-extrabold text-[15px] tracking-[0.8px] uppercase border-0 cursor-pointer transition-all"
              >
                <span>ANLADIM</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
};
