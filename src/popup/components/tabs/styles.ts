import styled from 'styled-components';

interface TabProps {
  selected?: boolean;
}

export const Container = styled.div``;

export const TabList = styled.ul<TabProps>`
  display: flex;
  justify-content: center;
  list-style: none;
  margin: 0px;
  padding: 0px;
`;

export const Tab = styled.li<TabProps>`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid transparent;
  column-gap: 6px;
  outline: none;
  padding: 12px;
  font-size: 12px;
  cursor: pointer;
  border-bottom-color: ${({ selected }) => selected && '#051A2A'};
`;

export const TabPanel = styled.div<{ selected?: boolean }>`
  height: ${({ selected }) => selected ? 'auto' : '0px'};
  padding-top: ${({ selected }) => selected && '28px'};
  overflow: hidden;
`;
