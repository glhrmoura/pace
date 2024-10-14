import React, {
  useState,
  useEffect,
  useCallback,
  useMemo
} from 'react';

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
  const { start, finish, time } = useCounter();

  const [loading, setLoading] = useState<boolean>(true);
  const [stopwatch, setStopwatch] = useState<StopwatchProps | null>(null);
  const [stopwatchList, setStopwatchList] = useState<StopwatchProps[]>([]);

  const startStopwatch = useCallback(async (time: number = 0, mustCreateStopwatch: boolean = true) => {
    start(time);

    if (mustCreateStopwatch) {
      const newStopwatch = new Stopwatch();
      setStopwatch(newStopwatch);
      StopwatchService.setCurrent(newStopwatch);
    }

    chrome.action.setBadgeText({ text: 'ON' });
  }, [start]);

  const finishStopwatch = useCallback(async () => {
    if (!stopwatch) return;

    const newStopwatch = new Stopwatch({
      ...stopwatch,
      endTime: time,
    });

    await StopwatchService.setCurrent(null);
    await StopwatchService.addListItem(newStopwatch);

    finish();
    setStopwatch(null);
    setStopwatchList((list) => [...list, newStopwatch]);
    chrome.action.setBadgeBackgroundColor({ color: '#051A2A' });
    chrome.action.setBadgeText({ text: '' });
  }, [stopwatch, time, finish]);

  const resetStopwatchList = useCallback(() => {
    setStopwatchList([]);
    StopwatchService.resetList();
  }, []);

  const loadStopwatch = useCallback(async () => {
    setLoading(true);

    const { list = [], current = null } = await StopwatchService.data();
    setStopwatchList(list);
    setStopwatch(current);

    if (current) {
      startStopwatch(Date.now() - current.createdAt, false);
    }

    setTimeout(() => setLoading(false), 500);
  }, [startStopwatch]);

  const totalTime = useMemo(
    () => stopwatchList.reduce((acc, { endTime = 0 }) => acc + endTime, 0),
    [stopwatchList]
  );

  useEffect(() => {
    loadStopwatch();
  }, []);

  if (loading) {
    return (
      <LoadingContainer>
        <ReactLoading type="cylon" width={50} height={50} color="#F7552C" />
      </LoadingContainer>
    );
  }

  return (
    <Container>
      <CounterContainer>
        <ControlButton onClick={() => stopwatch ? finishStopwatch() : startStopwatch()}>
          {stopwatch ? <Icon.Pause width={20} /> : <Icon.Play width={20} />}
        </ControlButton>
        <TimeCount>
          <TimeCountContent>{TimeUtil.toHHMMSS(time)}</TimeCountContent>
        </TimeCount>
      </CounterContainer>
      {Boolean(stopwatchList.length) && (
        <>
          <ListContainer>
            {stopwatchList.map((item, index) => (
              <StopwatchItem item={item} index={index} key={item.id} />
            ))}
          </ListContainer>
          <TimeTotalContainer>
            <TimeTotalLabel>Total</TimeTotalLabel>
            <TimeTotalValue>{TimeUtil.toHHMMSS(totalTime)}</TimeTotalValue>
          </TimeTotalContainer>
          <ResetContainer>
            <Button dense upper variant="dark" onClick={resetStopwatchList}>
              Reset
            </Button>
          </ResetContainer>
        </>
      )}
    </Container>
  );
};
