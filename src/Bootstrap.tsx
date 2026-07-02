import { useEffect, useState } from 'react';
import App from './App.tsx';
import StartupLoader from './components/StartupLoader.tsx';

const MIN_DISPLAY_MS = 1200;
const FADE_MS = 600;

export default function Bootstrap() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const started = performance.now();

    const dismiss = () => {
      const remaining = Math.max(0, MIN_DISPLAY_MS - (performance.now() - started));
      window.setTimeout(() => {
        setFading(true);
        window.setTimeout(() => setVisible(false), FADE_MS);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      dismiss();
    } else {
      window.addEventListener('load', dismiss, { once: true });
    }

    return () => window.removeEventListener('load', dismiss);
  }, []);

  return (
    <>
      {visible && <StartupLoader fading={fading} />}
      <div
        className={visible && !fading ? 'invisible' : 'visible'}
        aria-hidden={visible && !fading}
      >
        <App />
      </div>
    </>
  );
}
