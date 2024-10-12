import React, { useState, useEffect } from 'react';

import { Button } from '@popup/components/button';
import { TimerItem } from '@popup/components/timer-item';

import { useCounter } from '@/hooks/counter';

import { Timer } from '@/models/timer';

import {
  Container,
  ListContainer,
  ResetContainer,
  TimeTotalContainer,
  TimeTotalLabel,
  TimeTotalValue,
} from './styles';

import { TimerService } from '@/services/timer';

import { TimerProps } from '@/types/timer';

import { TimeUtil } from '@/utils/time';

import { Countdown } from './components/countdown';
import { TimePicker } from './components/time-picker';

export const TimerTab = () => {
  const [current, setCurrent] = useState<TimerProps>(null);
  const [list, setList] = useState<TimerProps[]>([]);

  const {
    start,
    pause,
    play,
    time,
    finish,
    setTime,
  } = useCounter({ down: true });

  const updateCurrent = (timer: TimerProps) => {
    setCurrent(timer);
    TimerService.setCurrent(timer);
  };

  const addListItem = async (item: TimerProps) => {
    if (!item) return;

    setList((oldList => [...oldList, item]));
    await TimerService.addListItem(item);
  };

  const resetList = () => {
    setList([]);
    TimerService.resetList();
  };

  const onStart = (data) => {
    const { hours, minutes, seconds } = data;

    const hoursToSeconds = hours * 3600;
    const minutesToSeconds = minutes * 60;
    const totalTime = hoursToSeconds + minutesToSeconds + seconds;

    if (totalTime <= 0) return;

    start(totalTime);
    updateCurrent(new Timer({ startTime: totalTime }));
  };

  const onPlay = () => {
    play();

    const {
      played = [],
    } = current;

    const updated: TimerProps = {
      ...current,
      played: [...played, Date.now()],
    };

    updateCurrent(updated);
  };

  const onPause = () => {
    pause();

    const {
      paused = [],
    } = current;

    const updated: TimerProps = {
      ...current,
      paused: [...paused, Date.now()],
    };

    updateCurrent(updated);
  };

  const onCancel = () => {
    finish();
    updateCurrent(null);
  };

  const onEndTime = async () => {
    await addListItem(current);
    updateCurrent(null);
  };

  const init = async () => {
    const {
      list = [],
      current = null,
    } = await TimerService.data();

    setList(list);

    if (!current) return;

    const {
      startTime,
      createdAt,
    } = current;

    const paused = [...(current.paused || [])];
    const played = [...(current.played || [])];

    const isPaused = played.length < paused.length;
    const endPoint = isPaused ? paused.pop() : Date.now();

    const totalPlayed = played?.reduce((acc, stamp) => acc + stamp, 0);
    const totalPaused = paused?.reduce((acc, stamp) => acc + stamp, 0);

    const totalTime = Math.max(0, (endPoint - createdAt) / 1000);
    const idleTime = Math.max(0, (totalPlayed - totalPaused) / 1000);
    const timeLeft = Math.max(0, (startTime - totalTime) + idleTime);

    if (timeLeft <= 0) {
      await addListItem(current);
      return updateCurrent(null);
    }

    if (isPaused) setTime(timeLeft);
    else start(timeLeft);

    updateCurrent(current);
  };

  useEffect(() => {
    if (time > 0) return;

    onEndTime();
  }, [time]);

  useEffect(() => {
    init();
  }, []);

  return (
    <Container>
      {current ? (
        <Countdown
          time={time}
          onPlay={onPlay}
          onPause={onPause}
          onCancel={onCancel}
          playing={current.played.length >= current.paused.length}
        />
      ) : (
        <>
          <TimePicker onStart={onStart} />
          {Boolean(list.length) && (
            <>
              <ListContainer>
                {list.map((timer, index) => (
                  <TimerItem
                    item={timer}
                    index={index}
                    key={timer.id}
                  />
                ))}
              </ListContainer>
              <TimeTotalContainer>
                <TimeTotalLabel>Total</TimeTotalLabel>
                <TimeTotalValue>
                  {TimeUtil.toHHMMSS(list.reduce((acc, { startTime }) => acc + startTime, 0))}
                </TimeTotalValue>
              </TimeTotalContainer>
              <ResetContainer>
                <Button
                  dense
                  upper
                  variant="dark"
                  onClick={resetList}
                >
                  Reset
                </Button>
              </ResetContainer>
            </>
          )}
        </>
      )}
    </Container>
  );
};

