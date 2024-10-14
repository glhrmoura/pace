import React, {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

import { useCounter } from '@/hooks/counter';

import { Timer } from '@/models/timer';

import { TimerService } from '@/services/timer';

import { TimerProps } from '@/types/timer';

import { TimeUtil } from '@/utils/time';

interface TimerContextProps {
  list: TimerProps[];
  timer: TimerProps | null;
  startTimer: (data: { hours: number, minutes: number, seconds: number }) => void;
  playTimer: () => void;
  pauseTimer: () => void;
  cancelTimer: () => void;
  resetList: () => void;
  time: number;
}

const TimerContext = createContext<TimerContextProps | undefined>(undefined);

export const TimerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [list, setList] = useState<TimerProps[]>([]);
  const [timer, setTimer] = useState<TimerProps | null>(null);

  const {
    start,
    pause,
    play,
    time,
    finish,
    setTime,
  } = useCounter({ down: true });

  const updateTimer = (timer: TimerProps | null) => {
    setTimer(timer);
    TimerService.setTimer(timer);
  };

  const addTimerToList = async (item: TimerProps) => {
    if (!item) return;
    setList((oldList) => [...oldList, item]);
    await TimerService.addTimerToList(item);
  };

  const resetList = () => {
    setList([]);
    TimerService.resetList();
  };

  const cancelTimer = () => {
    finish();
    updateTimer(null);
  };

  const onEnd = async () => {
    await addTimerToList(timer);
    updateTimer(null);
  };

  const startTimer = (data: { hours: number, minutes: number, seconds: number }) => {
    const { hours, minutes, seconds } = data;
    const time = TimeUtil.toMillisecond(hours, minutes, seconds);

    if (time <= 0) return;

    start(time);
    updateTimer(new Timer({ start: time }));
  };

  const playTimer = () => {
    const now = Date.now();
    const remaining = timer?.remaining || 0;

    play();
    updateTimer({
      ...timer!,
      pausedAt: 0,
      remaining: 0,
      createdAt: now,
      start: remaining,
    });
  };

  const pauseTimer = () => {
    const now = Date.now();
    const timeElapsed = now - (timer?.createdAt || 0);
    const remaining = (timer?.start || 0) - timeElapsed;

    pause();
    updateTimer({
      ...timer!,
      remaining,
      pausedAt: now,
    });
  };

  const loadTimer = async () => {
    const { list = [], current: timer = null } = await TimerService.data();

    setList(list);

    if (!timer) return;

    const timeElapsed = timer.pausedAt
      ? timer.pausedAt - timer.createdAt
      : Date.now() - timer.createdAt;

    const remaining = timer.start - timeElapsed;

    if (remaining <= 0) {
      await addTimerToList(timer);
      return updateTimer(null);
    }

    if (timer.pausedAt) setTime(remaining);
    else start(remaining);

    updateTimer(timer);
  };

  useEffect(() => {
    loadTimer();
  }, []);

  useEffect(() => {
    if (time > 0) return;
    onEnd();
  }, [time]);

  return (
    <TimerContext.Provider
      value={{
        list,
        timer,
        startTimer,
        playTimer,
        pauseTimer,
        cancelTimer,
        resetList,
        time,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimer must be used within a TimerProvider');
  }
  return context;
};
