import { useEffect, useRef, useState } from 'react';

const ICON_FULLSCREEN = 'https://jackku-blackjackcourses-software.com/wp-content/uploads/2025/09/fullscreenIcon.png';
const ICON_EXIT_FULLSCREEN = 'https://jackku-blackjackcourses-software.com/wp-content/uploads/2025/09/exitFullscreenIcon.png';
const ICON_ROTATE = 'https://jackku-blackjackcourses-software.com/wp-content/uploads/2025/09/rotate_phone_white.png';

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
}

function isLandscape() {
  if (window.screen.orientation && window.screen.orientation.type) {
    return window.screen.orientation.type.startsWith('landscape');
  }
  return window.innerWidth > window.innerHeight;
}

export function PracticeFrame({ src, aspectRatio = '1476 / 818' }) {
  const wrapperRef = useRef(null);
  const iframeRef = useRef(null);
  const [fakeFullscreen, setFakeFullscreen] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showRotate, setShowRotate] = useState(false);

  const fullscreen = fakeFullscreen || nativeFullscreen;

  // Keep screen awake
  useEffect(() => {
    let wakeLock = null;
    let cancelled = false;
    async function acquire() {
      try {
        if (!('wakeLock' in navigator)) return;
        wakeLock = await navigator.wakeLock.request('screen');
      } catch (e) {
        // ignore — wakeLock not supported / denied
      }
    }
    acquire();
    const onVis = async () => {
      if (!cancelled && document.visibilityState === 'visible') {
        await acquire();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVis);
      if (wakeLock) {
        try { wakeLock.release(); } catch (e) {}
      }
    };
  }, []);

  // Track native fullscreen exits (e.g. user presses Esc)
  useEffect(() => {
    const onChange = () => {
      const inFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
      setNativeFullscreen(inFs);
      if (!inFs && iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage({ fullscreen: false }, '*');
      }
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, []);

  // Orientation handling
  useEffect(() => {
    function handle() {
      const landscape = isLandscape();
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          { orientation: landscape ? 'landscape' : 'portrait' },
          '*'
        );
      }

      // Fake-fullscreen rotation logic (iOS): rotate the wrapper to force landscape view
      if (fakeFullscreen) {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;
        if (landscape) {
          Object.assign(wrapper.style, {
            width: '100vw',
            height: '100vh',
            transform: 'none',
            top: '0',
            left: '0',
          });
        } else {
          Object.assign(wrapper.style, {
            width: '100vh',
            height: '100vw',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(90deg)',
          });
        }
      }
    }
    handle();
    window.addEventListener('orientationchange', handle);
    window.addEventListener('resize', handle);
    return () => {
      window.removeEventListener('orientationchange', handle);
      window.removeEventListener('resize', handle);
    };
  }, [fakeFullscreen]);

  function showToast(message, ms = 3000) {
    setToast(message);
    setTimeout(() => setToast(null), ms);
  }

  async function toggleFullscreen() {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    if (!fullscreen) {
      showToast('請將手機橫向使用');

      if (!isIOS()) {
        // Native fullscreen
        try {
          if (wrapper.requestFullscreen) await wrapper.requestFullscreen();
          else if (wrapper.webkitRequestFullscreen) await wrapper.webkitRequestFullscreen();
          else if (wrapper.msRequestFullscreen) await wrapper.msRequestFullscreen();

          if (screen.orientation && screen.orientation.lock) {
            if (window.innerHeight > window.innerWidth) {
              screen.orientation.lock('landscape').catch(() => {});
            }
          }
        } catch (e) {
          // ignore
        }
      } else {
        // iOS fake fullscreen
        Object.assign(wrapper.style, {
          position: 'fixed',
          top: '0',
          left: '0',
          width: '100vw',
          height: '100vh',
          backgroundColor: '#000',
          zIndex: '100',
        });
        setFakeFullscreen(true);
      }

      iframeRef.current?.contentWindow?.postMessage({ fullscreen: true }, '*');
    } else {
      if (!isIOS()) {
        try {
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
          else if (document.msExitFullscreen) document.msExitFullscreen();
        } catch (e) {}
      } else {
        Object.assign(wrapper.style, {
          position: 'relative',
          width: '100%',
          height: 'auto',
          zIndex: '1',
          transform: '',
          top: '',
          left: '',
          backgroundColor: '',
        });
        setFakeFullscreen(false);
      }

      iframeRef.current?.contentWindow?.postMessage({ fullscreen: false }, '*');
      setShowRotate(false);
    }
  }

  return (
    <div
      ref={wrapperRef}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio,
        margin: '0 auto',
        borderRadius: 'var(--r-lg)',
        overflow: 'hidden',
        border: '1px solid var(--line)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <iframe
        ref={iframeRef}
        src={src}
        title="JackKu practice"
        allowFullScreen
        style={{
          width: '100%',
          height: '100%',
          border: 0,
          display: 'block',
          position: 'relative',
          zIndex: 1,
          background: '#0B1F1A',
        }}
      />

      {/* Button overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', zIndex: 200,
      }}>
        <img
          src={fullscreen ? ICON_EXIT_FULLSCREEN : ICON_FULLSCREEN}
          alt={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          onClick={toggleFullscreen}
          style={{
            position: 'absolute',
            bottom: 15, right: 15,
            width: 36, height: 36,
            cursor: 'pointer',
            pointerEvents: 'auto',
          }}
        />
      </div>

      {/* Rotate prompt — currently kept hidden to match the original behavior (commented out there too) */}
      {showRotate && (
        <div style={{
          position: 'fixed', top: 0, left: 0,
          width: '100vw', height: '100vh',
          background: 'rgba(0,0,0,0.85)',
          color: '#fff',
          textAlign: 'center',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
        }}>
          <img src={ICON_ROTATE} alt="Rotate" style={{ width: 300, height: 150 }} />
          <p style={{ fontSize: 20, fontWeight: 'bold', margin: 0 }}>請將手機橫向使用</p>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed',
          left: '50%',
          bottom: '60%',
          transform: 'translateX(-50%)',
          minWidth: 200,
          background: '#333',
          color: '#fff',
          textAlign: 'center',
          borderRadius: 8,
          padding: 12,
          fontSize: 14,
          zIndex: 9999,
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
