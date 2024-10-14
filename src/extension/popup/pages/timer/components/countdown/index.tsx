import React, { useRef, useEffect } from 'react';

import { Button } from '@popup/components/button';
import { Icon } from '@popup/components/assets/icon';

import { TimeUtil } from '@/core/utils/time';

import {
  Container,
  TimeCount,
  TimeCountContent,
  ButtonContainer,
} from './styles';

interface CountdownProps {
  time?: number;
  playing: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onCancel?: () => void;
}

export const Countdown = ({
  time = 0,
  playing,
  onPlay = () => { },
  onPause = () => { },
  onCancel = () => { },
}: CountdownProps) => {
  const timeCountRef = useRef<HTMLDivElement>();

  useEffect(() => {
    const { current } = timeCountRef;
    const { width } = current.getBoundingClientRect();
    current.style.left = `calc(50% - ${width / 2}px)`;
  }, []);
  return (
    <Container>
      <TimeCount>
        <TimeCountContent ref={timeCountRef}>
          {TimeUtil.toHHMMSS(time)}
        </TimeCountContent>
      </TimeCount>
      <ButtonContainer>
        <Button upper variant="outline" block onClick={onCancel}>
          Cancel
        </Button>
        <Button
          block
          upper
          variant="primary"
          onClick={playing ? onPause : onPlay}
          icon={playing ? <Icon.Pause width={10} /> : <Icon.Play width={10} />}
        >
          {playing ? 'Pause' : 'Resume'}
        </Button>
      </ButtonContainer>
    </Container>
  );
};
