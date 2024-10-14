import React from 'react';
import ReactLoading from 'react-loading';
import { Button } from '@popup/components/button';
import { Icon } from '@popup/components/assets/icon';
import { StopwatchItem } from '@popup/components/stopwatch-item';
import { useStopwatch } from '@/contexts/stopwatch';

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

import { TimeUtil } from '@/utils/time';

export const StopwatchTab = () => {
  const {
    loading,
    stopwatch,
    stopwatchList,
    startStopwatch,
    finishStopwatch,
    resetStopwatchList,
    totalTime,
    time,
  } = useStopwatch();

  console.log('loading', loading);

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
