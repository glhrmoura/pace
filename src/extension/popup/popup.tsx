import React from 'react';

import { Tabs } from '@popup/components/tabs';
import { TimerPage } from '@popup/pages/timer';
import { Header } from '@popup/components/header';
import { Icon } from '@popup/components/assets/icon';
import { StopwatchPage } from '@popup/pages/stopwatch';

import { TimerProvider } from '@/contexts/timer';
import { StopwatchProvider } from '@/contexts/stopwatch';

import { GlobalStyle } from '@/extension/popup/styles/global';

import { withProvider } from '@/hocs/with-provider';

import { Container, Content } from './popup.styles';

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
