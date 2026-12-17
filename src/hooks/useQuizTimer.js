import { useEffect, useRef, useState } from 'react';

export default function useQuizTimer(durationSeconds, enabled, onExpire) {
  const [secondsRemaining, setSecondsRemaining] = useState(durationSeconds);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!enabled) return undefined;

    const intervalId = window.setInterval(() => {
      setSecondsRemaining((remaining) => {
        if (remaining <= 1) {
          window.clearInterval(intervalId);
          onExpireRef.current();
          return 0;
        }
        return remaining - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [durationSeconds, enabled]);

  const minutes = Math.floor(secondsRemaining / 60).toString().padStart(2, '0');
  const seconds = (secondsRemaining % 60).toString().padStart(2, '0');

  return {
    secondsRemaining,
    timeLabel: `${minutes}:${seconds}`,
    isUrgent: secondsRemaining <= 60,
  };
}