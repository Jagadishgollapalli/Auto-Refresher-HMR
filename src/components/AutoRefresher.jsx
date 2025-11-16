import { useEffect, useState } from 'react';

const VERSION_CHECK_INTERVAL = 5000; // 5 seconds (fast for testing)
const IDLE_THRESHOLD = 10000; // 10 seconds idle
const VERSION_FILE_PATH = '/version.txt';

const AutoRefresher = () => {
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());
  const [myVersion, setMyVersion] = useState(null);
  const [observedVersion, setObservedVersion] = useState(null);
  const [isNewVersionAvailable, setIsNewVersionAvailable] = useState(false);

  // to track user activity
  useEffect(() => {
    const updateActivity = () => setLastActivityTime(Date.now());

    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);

    return () => {
      window.addEventListener('mousemove', updateActivity);
      window.addEventListener('keydown', updateActivity);
    };
  }, []);

  // check for version
  useEffect(() => {
    const checkVersion = async () => {
      try {
        const response = await fetch(VERSION_FILE_PATH, { cache: 'no-cache' });
        const version = await response.text();

        if (!myVersion) {
          console.log('📦 Initial version:', version);
          setMyVersion(version);
          setObservedVersion(version);
        } else if (version !== observedVersion) {
          console.log(
            '🆕 New version detected!',
            observedVersion,
            '→',
            version
          );
          setObservedVersion(version);
          setIsNewVersionAvailable(true);
        }
      } catch (error) {
        console.log('⚠️ Could not fetch version.txt (expected in dev)');
      }
    };
    checkVersion();
    const interval = setInterval(checkVersion, VERSION_CHECK_INTERVAL);
    return () => clearInterval(interval);
  }, [myVersion, observedVersion]);

  useEffect(() => {
    const checkIdle = () => {
      const idleTime = Date.now() - lastActivityTime;

      if (isNewVersionAvailable && idleTime > IDLE_THRESHOLD) {
        console.log('🔄 Auto-refreshing...');
        window.location.reload();
      }
    };
    const interval = setInterval(checkIdle, 1000);
    return () => clearInterval(interval);
  }, [isNewVersionAvailable, lastActivityTime]);

  if (isNewVersionAvailable) {
    return (
      <div
        style={{
          position: 'fixed',
          top: 20,
          right: 20,
          background: '#4CAF50',
          color: 'white',
          padding: '15px 20px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          zIndex: 9999,
        }}
      >
        <strong>🎉 New version available!</strong>
        <br />
        <small>Will refresh when you're idle for 10s</small>
        <br />
        <button
          onClick={() => window.location.reload()}
          style={{
            marginTop: '10px',
            padding: '5px 15px',
            background: 'white',
            color: '#4CAF50',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Refresh Now
        </button>
      </div>
    );
  }

  return null;
};

export default AutoRefresher;
