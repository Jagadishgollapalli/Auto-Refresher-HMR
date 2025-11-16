import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// added generate-version file in scripts, you can use either manual change of version number in version.txt file
// or just do npm run build, which will auto generate new version number with timestamp, which will trigger the auto refresh
