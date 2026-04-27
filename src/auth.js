import { useEffect, useState } from 'react';

const STORAGE_KEY = 'jk_user';
const EVENT = 'jk:auth-change';
const RETURN_KEY = 'jk_return_to';

function readUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function login(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event(EVENT));
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(EVENT));
}

export function setReturnTo(hash) {
  sessionStorage.setItem(RETURN_KEY, hash);
}

export function consumeReturnTo() {
  const v = sessionStorage.getItem(RETURN_KEY);
  if (v) sessionStorage.removeItem(RETURN_KEY);
  return v;
}

export function useAuth() {
  const [user, setUser] = useState(readUser);
  useEffect(() => {
    const handler = () => setUser(readUser());
    window.addEventListener(EVENT, handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener(EVENT, handler);
      window.removeEventListener('storage', handler);
    };
  }, []);
  return user;
}
