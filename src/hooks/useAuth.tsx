'use client';

import { 
  useState, 
  useEffect, 
  createContext, 
  useContext, 
  ReactNode 
} from 'react';
import { useRouter } from 'next/navigation';
import { 
  onAuthStateChanged, 
  User, 
  signOut 
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

// 1. Define the shape of our context, including the logout function
interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => void;
}

// 2. Create the context with a default value
const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true,
  logout: () => {},
});

// 3. Create the Provider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter(); // For redirecting after logout

  // This effect runs once and sets up a permanent listener
  useEffect(() => {
    // onAuthStateChanged returns an "unsubscribe" function
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    // Cleanup: stop listening when the component unmounts
    return () => unsubscribe();
  }, []);

  // 4. Define the logout function
  const logout = async () => {
    try {
      await signOut(auth);
      // The listener above will automatically set the user to null
      router.push('/login'); // Redirect to login page
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const value = {
    user,
    loading,
    logout,
  };

  // 5. We show nothing while loading to prevent the "Hydration failed" error
  return (
    <AuthContext.Provider value={value}>
      {!loading && children} 
    </AuthContext.Provider>
  );
}

// 6. Create the custom hook
export const useAuth = () => useContext(AuthContext);