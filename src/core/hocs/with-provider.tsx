import React, { ReactNode } from 'react';

type ChildProps = {
  [key: string]: any;
};

type ProviderProps = {
  children: ReactNode;
};

export const withProvider = (Child: React.ComponentType<ChildProps>, providers: React.ComponentType<ProviderProps>[]) => {
  return (props: ChildProps): JSX.Element => {
    return providers.reduceRight((AccumulatedChildren, Provider) => {
      return <Provider>{AccumulatedChildren}</Provider>;
    }, <Child {...props} />);
  };
};
