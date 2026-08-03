import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, auth, db, googleProvider, signInWithPopup, signOut, onAuthStateChanged } from '../lib/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInWithGoogle: async () => {},
  logout: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const signedInUser = result.user;

      if (signedInUser) {
        // 1. Save user to Firestore database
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
        } catch (dbErr) {
          console.error('Firestore user save error:', dbErr);
        }

        // 2. Notify backend server & trigger WhatsApp alert message for owner
        try {
          const notifyRes = await fetch('/api/notify-registration', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              displayName: signedInUser.displayName,
              email: signedInUser.email,
              uid: signedInUser.uid,
              photoURL: signedInUser.photoURL,
            }),
          });

          if (notifyRes.ok) {
            const data = await notifyRes.json();
            if (data.whatsappUrl) {
              // Open WhatsApp alert tab/window automatically to notify the owner
              window.open(data.whatsappUrl, '_blank');
            }
          }
        } catch (notifyErr) {
          console.error('WhatsApp notify error:', notifyErr);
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
    <AuthContext.Provider value={{ user, loading, signInWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

