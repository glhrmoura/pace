import React from 'react';

import ReactDOM from 'react-dom/client';
import { TimerTab } from '@popup/tabs/timer';
import { Tabs } from '@popup/components/tabs';
import { Header } from '@popup/components/header';
import { StopwatchTab } from '@popup/tabs/stopwatch';
import { Icon } from '@popup/components/assets/icon';

import { GlobalStyle } from '@/extension/popup/styles/global';

import { Container, Content } from './index.styles';

const Popup = () => {
  return (
    <Container>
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
    </Container>
  );
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(<Popup />);
