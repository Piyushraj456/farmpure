import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase'; // Ensure this path is correct
import { useUser } from '../context/userContext'; // Import your user context

const useUserData = () => {
  const { user } = useUser();  // Access user from the user context
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user || !user.uid) {
        setError('User UID not available');
        setLoading(false);
        return;
      }

      const userDoc = doc(db, 'users', user.uid);

      try {
        const userSnapshot = await getDoc(userDoc);
        if (userSnapshot.exists()) {
          setUserData(userSnapshot.data()); // Set user data from Firestore
        } else {
          setError('No such user document!');
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        setError(error.message);
      }
      setLoading(false);
    };

    fetchUserData();
  }, [user]); // Re-run when `user` changes

  return { userData, loading, error };
};

export default useUserData;
