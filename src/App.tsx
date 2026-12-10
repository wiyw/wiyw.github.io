import TerminalWindow from './components/TerminalWindow'
import Terminal from './components/Terminal'

export default function App() {
  return (
    <main className="h-[100dvh] w-full">
      <TerminalWindow>
        <Terminal />
      </TerminalWindow>
    </main>
  )
}
