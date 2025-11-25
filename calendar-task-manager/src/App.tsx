import { Calendar } from './components/Calendar'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📅 Calendar & Task Manager</h1>
        <p>Drag tasks between days • Mark complete • Track progress</p>
      </header>
      <main>
        <Calendar />
      </main>
    </div>
  )
}

export default App
