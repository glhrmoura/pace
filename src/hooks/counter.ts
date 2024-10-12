import { useRef, useState } from 'react';

interface UseCounterProps {
  down?: boolean;
  initTime?: number;
}

export const useCounter = ({ initTime = 0, down = false }: UseCounterProps = {}) => {
  const interval = useRef(null);
  const [time, setTime] = useState(initTime);

  const exec = () => {
    setTime((crrTime) => {
      const delta = down ? -1 :  1;
      const value = Math.max(crrTime + delta, 0);

      if (value <= 0) {
        clearInterval(interval.current);
      }

      return value;
    });
  };

  const play = () => {
    interval.current = setInterval(exec, 1000);
  };

  const start = async (startTime = 0) => {
    setTime(startTime);
    clearInterval(interval.current);

    play();
  };

  const pause = () => {
    clearInterval(interval.current);
  };

  const finish = async () => {
    setTime(0);
    clearInterval(interval.current);
  };

  return {
    start,
    pause,
    finish,
    play,
    time,
    setTime,
  };
};
