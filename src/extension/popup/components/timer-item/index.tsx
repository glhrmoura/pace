import React from 'react';

import { TimeUtil } from '@/core/utils/time';
import { TimerProps } from '@/core/types/timer';

import { Container, Title, Time } from './styles';

interface TimerItemProps {
  index?: number;
  item: TimerProps;
}

export const TimerItem = ({ item, index }: TimerItemProps) => {
  return (
    <Container>
      <Title>
        Session {index + 1}
      </Title>
      <Time>
        {TimeUtil.toHHMMSS(item.start / 1000)}
      </Time>
    </Container>
  );
};
