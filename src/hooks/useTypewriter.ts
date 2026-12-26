import { useEffect, useState } from 'react';

interface UseTypewriterOptions {
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseMs?: number;
  startDelayMs?: number;
  gapMs?: number;
}

/**
 * Continuously loops through the words: type, hold, delete, next.
 * Defaults match the tested version: 600ms start delay, 85ms/char typing,
 * 2000ms hold, 40ms/char deleting, 400ms gap between words.
 */
export function useTypewriter(
  words: string[],
  {
    typeSpeed = 85,
    deleteSpeed = 40,
    pauseMs = 2000,
    startDelayMs = 600,
    gapMs = 400,
  }: UseTypewriterOptions = {}
): string {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setStarted(true), startDelayMs);
    return () => window.clearTimeout(timer);
  }, [startDelayMs]);

  const [isHidden, setIsHidden] = useState(false);
  useEffect(() => {
    const onVisibility = () => setIsHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (!started || isHidden || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && displayText === currentWord) {
      delay = pauseMs;
    } else if (isDeleting && displayText === '') {
      delay = gapMs;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && displayText === currentWord) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }

      const nextLength = isDeleting
        ? displayText.length - 1
        : displayText.length + 1;

      setDisplayText(currentWord.slice(0, nextLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    started,
    isHidden,
    words,
    wordIndex,
    displayText,
    isDeleting,
    typeSpeed,
    deleteSpeed,
    pauseMs,
    gapMs,
  ]);

  return displayText;
}
