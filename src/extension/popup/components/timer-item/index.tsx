import React from 'react';

import { Container, Title, Time } from './styles';

import { TimerProps } from '@/types/timer';

import { TimeUtil } from '@/utils/time';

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
