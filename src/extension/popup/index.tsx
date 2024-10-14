import React from 'react';

import ReactDOM from 'react-dom/client';
import { TimerTab } from '@popup/pages/timer';
import { Tabs } from '@popup/components/tabs';
import { Header } from '@popup/components/header';
import { Icon } from '@popup/components/assets/icon';
import { StopwatchTab } from '@popup/pages/stopwatch';

import { TimerProvider } from '@/contexts/timer';
import { StopwatchProvider } from '@/contexts/stopwatch';

import { GlobalStyle } from '@/extension/popup/styles/global';

import { Container, Content } from './index.styles';

const Popup = () => {
  return (
    <Container>
      <StopwatchProvider>
        <TimerProvider>
          <GlobalStyle />
          <Header />
          <Content>
            <Tabs
              panels={[<StopwatchTab />, <TimerTab />]}
              tabs={[
                { icon: <Icon.Stopwatch />, label: 'Stopwatch' },
                { icon: <Icon.Timer width={22} />, label: 'Timer' },
              ]}
            />
          </Content>
        </TimerProvider>
      </StopwatchProvider>
    </Container>
  );
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<Popup />);
