import React from 'react';

import { Tabs } from '@popup/components/tabs';
import { TimerPage } from '@popup/pages/timer';
import { Header } from '@popup/components/header';
import { Icon } from '@popup/components/assets/icon';
import { StopwatchPage } from '@popup/pages/stopwatch';
import { Container, Content } from '@popup/popup.styles';

import { TimerProvider } from '@/core/contexts/timer';
import { withProvider } from '@/core/hocs/with-provider';
import { StopwatchProvider } from '@/core/contexts/stopwatch';

import { GlobalStyle } from '@/extension/popup/styles/global';

const Component = () => {
  return (
    <Container>
      <GlobalStyle />
      <Header />
      <Content>
        <Tabs
          panels={[<StopwatchPage />, <TimerPage />]}
          tabs={[
            { icon: <Icon.Stopwatch />, label: 'Stopwatch' },
            { icon: <Icon.Timer width={22} />, label: 'Timer' },
          ]}
        />
      </Content>
    </Container>
  );
};

export const Popup = withProvider(Component, [
  StopwatchProvider,
  TimerProvider,
]);
