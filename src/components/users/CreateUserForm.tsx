'use client';

import { useState } from "react";
import { Button } from "../ui/Button";

export function CreateUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Creating user...');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_VM_API_URL}/api/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create user');
      }

      const newUser = await response.json();
      setMessage(`Success! User created with ID: ${newUser.id}`);
      setName('');
      setEmail('');
    } catch (error) {
      setMessage((error as Error).message);
    }
  };

  return (
    // Form container: Dark background, light border, rounded corners, shadow
    <div className="w-full max-w-md p-8 space-y-6 bg-slate-800 border border-slate-700 rounded-lg shadow-xl">
      {/* Title: Bright white text, centered, bold */}
      <h2 className="text-2xl font-bold text-center text-white">Create a New User</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          {/* Label: Bright white text */}
          <label htmlFor="name" className="text-sm font-medium text-white">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            // Input field: Light background, dark text, pink focus ring
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>
        <div>
          {/* Label: Bright white text */}
          <label htmlFor="email" className="text-sm font-medium text-white">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            // Input field: Light background, dark text, pink focus ring
            className="w-full px-3 py-2 mt-1 text-slate-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>
        {/* Button: Use the graffiti theme's vibrant pink for the background */}
        <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded transition duration-200">
          Create User
        </Button>
      </form>
      {/* Message: Bright white text */}
      {message && <p className="text-center text-sm mt-4 text-white">{message}</p>}
    </div>
  );
}