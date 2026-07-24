import { Tabs } from './components/tabs'
import { TimerPage } from './pages/timer'
import { Header } from './components/header'
import { Icon } from './components/assets/icon'
import { StopwatchPage } from './pages/stopwatch'
import { Container, Content } from './App.styles'
import { Global } from './styles/global'
import { TimerProvider } from '../shared/contexts/timer'
import { withProvider } from '../shared/hocs/with-provider'
import { StopwatchProvider } from '../shared/contexts/stopwatch'

const Component = () => {
  return (
    <Container>
      <Global />
      <Header />
      <Content>
        <Tabs
          panels={[<StopwatchPage />, <TimerPage />]}
          tabs={[
            { icon: <Icon.Stopwatch />, label: 'Stopwatch' },
            { icon: <Icon.Timer width={22} />, label: 'Timer' },
          ]}
        />
      </Content>
    </Container>
  )
}

const App = withProvider(Component, [StopwatchProvider, TimerProvider])

export default App
