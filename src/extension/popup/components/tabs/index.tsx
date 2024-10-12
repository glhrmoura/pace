import React, { useState } from 'react';

import {
  Container,
  TabList,
  Tab,
  TabPanel,
} from './styles';

interface TabsProps {
  panels: React.ReactNode[];
  tabs: { icon: React.ReactNode, label: string }[];
}

export const Tabs = ({ tabs, panels }: TabsProps) => {
  const [index, setIndex] = useState(0);

  return (
    <Container>
      <TabList>
        {tabs.map((tab, itemIndex) => (
          <Tab
            key={itemIndex}
            selected={index == itemIndex}
            onClick={() => setIndex(itemIndex)}
          >
            {tab.icon} {tab.label}
          </Tab>
        ))}
      </TabList>
      {panels.map((panel, itemIndex) => (
        <TabPanel
          key={itemIndex}
          selected={index == itemIndex}
        >
          {panel}
        </TabPanel>
      ))}
    </Container>
  );
};
