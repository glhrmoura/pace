import React from 'react';

import { Image } from '@/extension/popup/components/assets/image';

import { Container, Title } from './styles';

export const Header = () => {
  return (
    <Container>
      <Image.Logo width={20} height={20} />
      <Title>Pace</Title>
    </Container>
  );
};
