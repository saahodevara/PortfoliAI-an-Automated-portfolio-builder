
import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import { GithubAuthProvider } from 'firebase/auth';
import { auth, googleProvider, githubProvider } from '../firebase';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  /** GitHub OAuth access token — available after loginWithGitHub() */
  githubToken: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, title: string, email: string, password?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginWithGitHub: () => Promise<void>;
  logout: () => Promise<void>;
  resendVerification: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [githubToken, setGithubToken] = useState<string | null>(() => {
    // Persist across refreshes within the same browser session
    return sessionStorage.getItem('gh_token');
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const appUser: User = {
          id: firebaseUser.uid,
          name: firebaseUser.displayName || 'Anonymous',
          email: firebaseUser.email || '',
          title: 'Professional',
          emailVerified: firebaseUser.emailVerified
        };
        setUser(appUser);
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
        // Clear stored GitHub token when logged out
        setGithubToken(null);
        sessionStorage.removeItem('gh_token');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signup = async (name: string, title: string, email: string, password?: string) => {
    if (!password) throw new Error("Password is required for email signup");
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName: name });
    await sendEmailVerification(userCredential.user);
  };

  const loginWithGoogle = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const loginWithGitHub = async () => {
    // Request `public_repo` scope so the token can create & push to repositories.
    // This must be done before every call to signInWithPopup.
    githubProvider.addScope('public_repo');
    const result = await signInWithPopup(auth, githubProvider);
    // Capture the GitHub OAuth access token from the popup result
    const credential = GithubAuthProvider.credentialFromResult(result);
    const token = credential?.accessToken ?? null;
    if (token) {
      setGithubToken(token);
      sessionStorage.setItem('gh_token', token);
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const resendVerification = async () => {
    if (auth.currentUser) {
      await sendEmailVerification(auth.currentUser);
    }
  };

  return (
    <AuthContext.Provider value={{
      user, isLoggedIn, isLoading, githubToken,
      login, signup, loginWithGoogle, loginWithGitHub,
      logout, resendVerification,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
