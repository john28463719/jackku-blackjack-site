import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as analyticsSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDy9OYV5Irl_U_rw24TX_MoyGTcqod8Yy4',
  authDomain: 'jackkublackjack.firebaseapp.com',
  projectId: 'jackkublackjack',
  storageBucket: 'jackkublackjack.firebasestorage.app',
  messagingSenderId: '191470176453',
  appId: '1:191470176453:web:322a4f6f599f38f979c8ac',
  measurementId: 'G-FNBEPW78FT',
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Analytics fails on some environments (SSR, in-app browsers); guard it.
analyticsSupported().then((ok) => { if (ok) getAnalytics(app); }).catch(() => {});
