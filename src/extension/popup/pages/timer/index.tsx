import React from 'react';

import { Button } from '@popup/components/button';
import { TimerItem } from '@popup/components/timer-item';

import { TimeUtil } from '@/core/utils/time';
import { useTimer } from '@/core/contexts/timer';

import {
  Container,
  ListContainer,
  ResetContainer,
  TimeTotalContainer,
  TimeTotalLabel,
  TimeTotalValue,
} from './styles';

import { Countdown } from './components/countdown';
import { TimePicker } from './components/time-picker';

export const TimerPage = () => {
  const {
    list,
    timer,
    time,
    startTimer,
    playTimer,
    pauseTimer,
    cancelTimer,
    resetList,
  } = useTimer();

  return (
    <Container>
      {timer ? (
        <Countdown
          time={time}
          onPlay={playTimer}
          onPause={pauseTimer}
          onCancel={cancelTimer}
          playing={!timer.pausedAt}
        />
      ) : (
        <>
          <TimePicker onStart={startTimer} />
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
