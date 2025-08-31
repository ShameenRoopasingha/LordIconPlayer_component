Usage

import './App.css';
import icon from './assets/cycle.json';
import LordIconPlayer from './assets/LordIconPlayer';

function App() {
  return (
    <div>
      <button type="button">
        Click me  
        <LordIconPlayer src={icon} trigger="hover" size={90} />
      </button>
    </div>
  );
}

export default App;
