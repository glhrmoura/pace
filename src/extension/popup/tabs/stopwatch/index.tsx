import React, { useState, useEffect } from 'react';

import ReactLoading from 'react-loading';
import { Button } from '@popup/components/button';
import { Icon } from '@popup/components/assets/icon';
import { StopwatchItem } from '@popup/components/stopwatch-item';

import { useCounter } from '@/hooks/counter';

import { Stopwatch } from '@/models/stopwatch';

import {
  Container,
  CounterContainer,
  TimeCount,
  ControlButton,
  ListContainer,
  ResetContainer,
  TimeCountContent,
  TimeTotalContainer,
  TimeTotalLabel,
  TimeTotalValue,
  LoadingContainer,
} from './styles';

import { StopwatchService } from '@/services/stopwatch';

import { StopwatchProps } from '@/types/stopwatch';

import { TimeUtil } from '@/utils/time';

export const StopwatchTab = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [stopwatch, setStopwatch] = useState<StopwatchProps>(null);
  const [stopwatchList, setStopwatchList] = useState<StopwatchProps[]>([]);

  const {
    start,
    finish,
    time,
  } = useCounter();

  const startStopwatch = async (time: number = 0, mustCreateStopwatch: boolean = true) => {
    start(time);

    if (mustCreateStopwatch) {
      const newStopwatch = new Stopwatch();

      setStopwatch(newStopwatch);
      StopwatchService.setCurrent(newStopwatch);
    }

    chrome.action.setBadgeText({ text: 'ON' });
  };

  const finishStopwatch = async () => {
    const newStopwatch = new Stopwatch({
      ...stopwatch,
      endTime: time,
    });

    await StopwatchService.setCurrent(null);
    await StopwatchService.addListItem(newStopwatch);

    finish();
    setStopwatch(null);
    setStopwatchList((list) => [...list, newStopwatch]);
    chrome.action.setBadgeBackgroundColor({ color: '#F7552C' });
    chrome.action.setBadgeText({ text: '' });
  };

  const resetStopwatchList = () => {
    setStopwatchList([]);
    StopwatchService.resetList();
  };

  const init = async () => {
    setLoading(true);

    const {
      list = [],
      current = null,
    } = await StopwatchService.data();

    setStopwatchList(list);
    setStopwatch(current);

    if (current) {
      startStopwatch((Date.now() - current.createdAt) / 1000, false);
    }

    setTimeout(() => setLoading(false), 500);
  };

  const onControlClick = () => {
    if (stopwatch) finishStopwatch();
    else startStopwatch();
  };

  useEffect(() => {
    init();
  }, []);

  if (loading) {
    return (
      <LoadingContainer>
        <ReactLoading
          type="cylon"
          width={50}
          height={50}
          color="#F7552C"
        />
      </LoadingContainer>
    );
  }

  return (
    <Container>
      <CounterContainer>
        <ControlButton onClick={onControlClick}>
          {stopwatch ? <Icon.Pause width={20} /> : <Icon.Play width={20} />}
        </ControlButton>
        <TimeCount>
          <TimeCountContent>
            {TimeUtil.toHHMMSS(time)}
          </TimeCountContent>
        </TimeCount>
      </CounterContainer>
      {Boolean(stopwatchList.length) && (
        <>
          <ListContainer >
            {stopwatchList.map((stopwatch, index) => (
              <StopwatchItem
                item={stopwatch}
                index={index}
                key={stopwatch.id}
              />
            ))}
          </ListContainer>
          <TimeTotalContainer>
            <TimeTotalLabel>Total</TimeTotalLabel>
            <TimeTotalValue>
              {TimeUtil.toHHMMSS(stopwatchList.reduce((acc, { endTime }) => acc + endTime, 0))}
            </TimeTotalValue>
          </TimeTotalContainer>
          <ResetContainer>
            <Button
              dense
              upper
              variant="dark"
              onClick={resetStopwatchList}
            >
              Reset
            </Button>
          </ResetContainer>
        </>
      )}
    </Container>
  );
};

