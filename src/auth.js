import { useEffect, useState } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  sendEmailVerification,
} from 'firebase/auth';
import { auth, googleProvider } from './firebase.js';

const RETURN_KEY = 'jk_return_to';

function mapUser(u) {
  if (!u) return null;
  return {
    uid: u.uid,
    email: u.email,
    name: u.displayName || (u.email ? u.email.split('@')[0] : '玩家'),
    photoURL: u.photoURL,
  };
}

export function useAuth() {
  const [user, setUser] = useState(() => mapUser(auth.currentUser));
  useEffect(() => {
    return onAuthStateChanged(auth, (u) => setUser(mapUser(u)));
  }, []);
  return user;
}

export async function loginWithEmail(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return mapUser(cred.user);
}

export async function signupWithEmail(email, password, displayName, { sendVerification = false } = {}) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  if (sendVerification) {
    try { await sendEmailVerification(cred.user); } catch {}
  }
  return mapUser(cred.user);
}

export async function resetPassword(email) {
  await sendPasswordResetEmail(auth, email);
}

export async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, googleProvider);
  return mapUser(cred.user);
}

export async function logout() {
  await signOut(auth);
}

export function setReturnTo(hash) {
  sessionStorage.setItem(RETURN_KEY, hash);
}

export function consumeReturnTo() {
  const v = sessionStorage.getItem(RETURN_KEY);
  if (v) sessionStorage.removeItem(RETURN_KEY);
  return v;
}
