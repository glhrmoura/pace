import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Title = styled.h2`
  font-size: 12px;
  font-weight: 400;
  margin: 0px;
  color: #777777;
`;

export const TimeFieldContainer = styled.div`
  display: flex;
  column-gap: 8px;
  align-items: center;
  margin-top: 8px;
  margin-bottom: 16px;
`;

export const TimeFieldGroup = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #F1F1F1;
  align-items: center;
  position: relative;
  padding: 16px;
  height: 100px;
  border-radius: 6px;
`;

export const TimeField = styled.input`
  width: 100%;
  height: 100%;
  font-size: 32px;
  border: none;
  background-color: #F1F1F1;
  outline: none;
  text-align: center;
`;

export const TimeLabel = styled.span`
  display: inline-block;
  font-size: 12px;
  font-weight: 400;
  margin-bottom: 6px;
`;

export const StartButtonLabel = styled.span`
  text-transform: uppercase;
  margin-left: 12px;
  font-size: 12px;
  color: #FFFFFF;
`;
