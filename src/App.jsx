import Home from './pages/Home';
import './App.css'

function App() {
  return (
    <div className="App portfolio-wrapper">
      <div className="code-background" aria-hidden="true">
        <span className="code-float code-float--one">{'</>'}</span>
        <span className="code-float code-float--two">{'{ }'}</span>
        <span className="code-float code-float--three">{'()'}</span>
        <span className="code-float code-float--four">{'; //'}</span>
        <span className="code-float code-float--five">{'<div>'}</span>
        <span className="code-float code-float--six">{'const'}</span>
        <span className="code-float code-float--seven">{'return'}</span>
        <span className="code-float code-float--eight">{'async'}</span>
        <span className="code-float code-float--nine">{'fetch()'}</span>
        <span className="code-float code-float--ten">{'useEffect'}</span>
        <span className="code-float code-float--eleven">{'<section>'}</span>
        <span className="code-float code-float--twelve">{'{props}'}</span>
      </div>
      <Home />
    </div>
  )
}

export default App
