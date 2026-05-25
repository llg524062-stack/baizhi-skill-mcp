import { useEffect, useState } from 'react';

interface TypeItTitleProps {
  description?: string;
}

export default function TypeItTitle({ description = '百智AI工作台' }: TypeItTitleProps) {
  const [phase, setPhase] = useState<'welcome' | 'title'>('welcome');
  const [welcomeText, setWelcomeText] = useState('');
  const [titleChars, setTitleChars] = useState<string[]>([]);
  const [titleIndex, setTitleIndex] = useState(0);

  const welcomeFull = '欢迎来到';

  useEffect(() => {
    if (phase !== 'welcome') return;
    if (welcomeText.length < welcomeFull.length) {
      const timer = setTimeout(() => {
        setWelcomeText(welcomeFull.slice(0, welcomeText.length + 1));
      }, 100);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setPhase('title'), 400);
    return () => clearTimeout(timer);
  }, [phase, welcomeText]);

  useEffect(() => {
    if (phase !== 'title') return;
    setTitleChars(Array.from(description));
    setTitleIndex(0);
  }, [phase, description]);

  useEffect(() => {
    if (phase !== 'title' || titleIndex >= titleChars.length) return;
    const timer = setTimeout(() => setTitleIndex((i) => i + 1), 80);
    return () => clearTimeout(timer);
  }, [phase, titleIndex, titleChars.length]);

  const isEmoji = (char: string) =>
    /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]/u.test(char);

  return (
    <div className="flex items-center gap-1" data-v-6ff7727b>
      {phase === 'welcome' && (
        <div className="text-[2rem] font-[600] leading-10 relative z-10 text-black">
          <span className="type-it">{welcomeText}</span>
          {welcomeText.length < welcomeFull.length && <span className="type-it-cursor" />}
        </div>
      )}
      {phase === 'title' && (
        <div className="text-[2rem] font-[600] leading-10">
          <div className="text-with-emoji relative type-it">
            {titleChars.slice(0, titleIndex).map((char, i) =>
              isEmoji(char) ? (
                <span key={i} className="emoji">
                  {char}
                </span>
              ) : (
                <span key={i} className="text-char">
                  {char}
                </span>
              ),
            )}
            {titleIndex < titleChars.length && <span className="type-it-cursor" />}
          </div>
        </div>
      )}
    </div>
  );
}
