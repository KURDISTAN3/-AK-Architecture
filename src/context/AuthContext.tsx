import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged } from '../lib/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  whatsappAlertUrl: string | null;
  clearWhatsAppAlert: () => void;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  whatsappAlertUrl: null,
  clearWhatsAppAlert: () => {},
  signInWithGoogle: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [whatsappAlertUrl, setWhatsappAlertUrl] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const clearWhatsAppAlert = () => setWhatsappAlertUrl(null);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const signedInUser = result.user;

      if (signedInUser) {
        // 1. Save user to Firestore database in background
        try {
          const userRef = doc(db, 'users', signedInUser.uid);
          const userSnap = await getDoc(userRef);

          await setDoc(
            userRef,
            {
              uid: signedInUser.uid,
              displayName: signedInUser.displayName || '',
              email: signedInUser.email || '',
              photoURL: signedInUser.photoURL || '',
              lastLoginAt: serverTimestamp(),
              createdAt: userSnap.exists() ? userSnap.data().createdAt || serverTimestamp() : serverTimestamp(),
            },
            { merge: true }
          );

          // Save to instant registrations log for owner review
          const logRef = doc(db, 'registrations', `${signedInUser.uid}_${Date.now()}`);
          await setDoc(logRef, {
            uid: signedInUser.uid,
            displayName: signedInUser.displayName || '',
            email: signedInUser.email || '',
            photoURL: signedInUser.photoURL || '',
            registeredAt: serverTimestamp(),
          });
        } catch (dbErr) {
          console.error('Firestore user save error:', dbErr);
        }

        // 2. Silent backend notification trigger (completely invisible to registering user)
        try {
          await fetch('/api/notify-registration', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              displayName: signedInUser.displayName,
              email: signedInUser.email,
              uid: signedInUser.uid,
              photoURL: signedInUser.photoURL,
            }),
          });
        } catch (notifyErr) {
          console.error('Background notify error:', notifyErr);
        }
      }
    } catch (error) {
      console.error('Google Sign In Error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Sign Out Error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, whatsappAlertUrl, clearWhatsAppAlert, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

