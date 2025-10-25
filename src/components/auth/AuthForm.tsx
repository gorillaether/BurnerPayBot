'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { Button } from '../ui/Button';

interface AuthFormProps {
  mode: 'login' | 'signup';
}

export function AuthForm({ mode }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const title = mode === 'login' ? 'Log In' : 'Sign Up';
  const buttonText = mode === 'login' ? 'Log In' : 'Create Account';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      router.push('/');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-slate-800/50 rounded-lg shadow-md backdrop-blur-sm border border-slate-700">
      {/* ✅ FIX: Title text is now bright white */}
      <h2 className="text-2xl font-bold text-center text-white">{title}</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          {/* ✅ FIX: Label text is now a lighter, more readable slate color */}
          <label htmlFor="email" className="text-sm font-medium text-slate-300">
            Email Address
          </label>
          <input
            id="email" type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} required
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <div>
          {/* ✅ FIX: Label text is now a lighter, more readable slate color */}
          <label htmlFor="password"  className="text-sm font-medium text-slate-300">
            Password
          </label>
          <input
            id="password" type="password" value={password}
            onChange={(e) => setPassword(e.target.value)} required
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-slate-200 border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>
        <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700">{buttonText}</Button>
      </form>
      {error && <p className="text-center text-sm text-red-500 mt-4">{error}</p>}
    </div>
  );
}