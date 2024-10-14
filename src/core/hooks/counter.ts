import { useRef, useState, useEffect } from 'react';

interface UseCounterProps {
  down?: boolean;
  initTime?: number;
}

export const useCounter = ({ initTime = 0, down = false }: UseCounterProps = {}) => {
  const interval = useRef<NodeJS.Timeout | null>(null);
  const [time, setTimeState] = useState(initTime / 1000);

  const setTime = (newTime: number) => {
    setTimeState(newTime / 1000);
  };

  const exec = () => {
    setTimeState((crrTime) => {
      const delta = down ? -1 : 1;
      const value = Math.max(crrTime + delta, 0);

      if (value <= 0 && interval.current) {
        clearInterval(interval.current);
        interval.current = null;
      }

      return value;
    });
  };

  const play = () => {
    if (interval.current) return;
    interval.current = setInterval(exec, 1000);
  };

  const start = (time = 0) => {
    setTime(time);
    if (interval.current) clearInterval(interval.current);
    play();
  };

  const pause = () => {
    if (interval.current) {
      clearInterval(interval.current);
      interval.current = null;
    }
  };

  const finish = () => {
    setTime(0);
    if (interval.current) {
      clearInterval(interval.current);
      interval.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (interval.current) {
        clearInterval(interval.current);
      }
    };
  }, []);

  return {
    start,
    pause,
    finish,
    play,
    time,
    setTime,
  };
};
