import { useState } from 'react';
import AutoRefresher from './components/AutoRefresher';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <AutoRefresher />

      <div className="App">
        <h1>AutoRefresher Test App</h1>

        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
          <p>Click the button to stay "active"</p>
        </div>

        <div>
          <h3>Test Instructions:</h3>
          <ol>
            <li>
              Create <code>public/version.txt</code> with "v1.0.0"
            </li>
            <li>Wait 5 seconds - you'll see "Initial version" in console</li>
            <li>Change version.txt to "v2.0.0"</li>
            <li>Wait 5 seconds - green notification appears!</li>
            <li>Stop clicking/moving mouse for 10 seconds</li>
            <li>Page auto-refreshes! ✨</li>
          </ol>
        </div>
      </div>
    </>
  );
}

export default App;
