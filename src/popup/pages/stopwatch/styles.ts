import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ControlButton = styled.button`
  width: 60px;
  height: 60px;
  background-color: #F7552C;
  border: none;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`;

export const CounterContainer = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #F1F1F1;
  padding: 16px;
`;

export const TimeCount = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  font-size: 36px;
  user-select: none;
`;

export const TimeCountContent = styled.div`
  position: relative;
  left: calc(50% - 70px);
`;

export const ListContainer = styled.div`
  margin-top: 24px;
`;

export const TimeTotalContainer = styled.div`
  background-color: #F7552C;
  padding: 12px;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
`;

export const TimeTotalLabel = styled.span`
  font-size: 12px;
  font-weight: 500;
    color: #FFFFFF;
  text-transform: uppercase;
`;

export const TimeTotalValue = styled.span`
  font-size: 12px;
  font-weight: 700;
    color: #FFFFFF;
`;

export const ResetContainer = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: flex-end;
`;

export const LoadingContainer = styled.div`
  display: flex;
  justify-content: center;
`

export const LoadingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 3px solid #f1f1f1;
  border-top-color: #f7552c;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`
