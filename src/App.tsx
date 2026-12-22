/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useRef} from 'react';

const PRESENTATION_PATH = '/assets/aistudio/Nanoparticles_f5f700e4.html';
const SLIDE_KEYS = new Set(['ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp', ' ']);

export default function App() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!SLIDE_KEYS.has(event.key)) {
        return;
      }
      const frameWindow = iframeRef.current?.contentWindow;
      if (!frameWindow) {
        return;
      }
      event.preventDefault();
      frameWindow.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: event.key,
          bubbles: true,
          cancelable: true,
        }),
      );
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLoad = () => {
    iframeRef.current?.focus();
  };

  return (
    <main className="fixed inset-0 h-screen w-screen overflow-hidden bg-[#070b1c]">
      <iframe
        ref={iframeRef}
        src={PRESENTATION_PATH}
        title="Nanoparticles Presentation"
        onLoad={handleLoad}
        allow="fullscreen"
        allowFullScreen
        className="block h-full w-full border-0 bg-[#070b1c]"
      />
    </main>
  );
}
