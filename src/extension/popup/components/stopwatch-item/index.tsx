import React from 'react';

import { StopwatchProps } from '@/types/stopwatch';

import { TimeUtil } from '@/utils/time';

import { Container, Title, Time } from './styles';

interface StopwatchItemProps {
  index?: number;
  item: StopwatchProps;
}

export const StopwatchItem = ({ item, index }: StopwatchItemProps) => {
  return (
    <Container>
      <Title>
        Lap {index + 1}
      </Title>
      <Time>
        {TimeUtil.toHHMMSS(item.endTime)}
      </Time>
    </Container>
  );
};
