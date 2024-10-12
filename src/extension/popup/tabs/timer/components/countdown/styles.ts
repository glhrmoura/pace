import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TimeCountContent = styled.div`
  position: relative;
`;

export const TimeCount = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 36px;
  user-select: none;
  background-color: #F1F1F1;
  border-radius: 8px;
  padding: 12px;
`;

export const ButtonContainer = styled.div`
  display: flex;
  margin-top: 28px;
  column-gap: 16px;
`;
