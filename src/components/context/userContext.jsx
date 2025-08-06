import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async (userId) => {
    try {
      console.log("Fetching user data for UID:", userId);
      const userRef = doc(db, "users", userId);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const data = userSnap.data();
        console.log("User data found:", data);
        setUserData(data);
      } else {
        console.log("No user document found for:", userId);
        setUserData(null);
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData(null);
    }
  };

  useEffect(() => {
    let unsubscribe = () => {};

    const initializeAuth = async () => {
      unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
        console.log("Auth state changed:", currentUser ? `User ${currentUser.uid} logged in` : "No user");

        if (currentUser) {
          setUser(currentUser);
          await fetchUserData(currentUser.uid);
        } else {
          setUser(null);
          setUserData(null);
        }
        
        setLoading(false);
      });
    };

    initializeAuth();
    return () => unsubscribe();
  }, []);

  const value = {
    user,
    userData,
    loading,
    refreshUserData: () => user && fetchUserData(user.uid)
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};