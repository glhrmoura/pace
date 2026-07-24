import type { ComponentType, ReactElement, ReactNode } from 'react'

type ChildProps = Record<string, unknown>

type ProviderProps = {
  children: ReactNode
}

export const withProvider = (
  Child: ComponentType<ChildProps>,
  providers: ComponentType<ProviderProps>[],
) => {
  return (props: ChildProps): ReactElement => {
    return providers.reduceRight((AccumulatedChildren, Provider) => {
      return <Provider>{AccumulatedChildren}</Provider>
    }, <Child {...props} />)
  }
}
