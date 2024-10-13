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
  const [list, setList] = useState<TimerProps[]>([]);
  const [timer, setCurrent] = useState<TimerProps>(null);

  const {
    start,
    pause,
    play,
    time,
    finish,
    setTime,
  } = useCounter({ down: true });

  const update = (timer: TimerProps) => {
    setCurrent(timer);
    TimerService.setCurrent(timer);
  };

  const resetList = () => {
    setList([]);
    TimerService.resetList();
  };

  const onCancel = () => {
    finish();
    update(null);
  };

  const onEndTime = async () => {
    await addListItem(timer);
    update(null);
  };

  const addListItem = async (item: TimerProps) => {
    if (!item) return;

    setList((oldList => [...oldList, item]));
    await TimerService.addListItem(item);
  };

  const onStart = (data) => {
    const { hours, minutes, seconds } = data;
    const time = TimeUtil.toMillisecond(hours, minutes, seconds);

    if (time <= 0) return;

    start(time / 1000);
    update(new Timer({ start: time }));
  };

  const onPlay = () => {
    const now = Date.now();
    const remaining = timer.remaining;

    play();
    update({
      ...timer,
      pausedAt: 0,
      remaining: 0,
      createdAt: now,
      start: remaining,
    });
  };

  const onPause = () => {
    const now = Date.now();
    const timeElapsed = now - timer.createdAt;
    const remaining = timer.start - timeElapsed;

    pause();
    update({
      ...timer,
      remaining,
      pausedAt: now,
    });
  };

  const load = async () => {
    const { list = [], current: timer = null } = await TimerService.data();

    setList(list);

    if (timer) {
      let timeElapsed = 0;

      if (timer.pausedAt) {
        timeElapsed = timer.pausedAt - timer.createdAt;
      } else {
        timeElapsed = Date.now() - timer.createdAt;
      }

      const remaining = timer.start - timeElapsed;

      if (remaining <= 0) {
        await addListItem(timer);
        return update(null);
      }

      if (timer.pausedAt) setTime(remaining / 1000);
      else start(remaining / 1000);

      update(timer);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (time > 0) return;
    onEndTime();
  }, [time]);

  return (
    <Container>
      {timer ? (
        <Countdown
          time={time}
          onPlay={onPlay}
          onPause={onPause}
          onCancel={onCancel}
          playing={!timer.pausedAt}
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
                  {TimeUtil.toHHMMSS(list.reduce((acc, { start }) => acc + (start / 1000), 0))}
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
