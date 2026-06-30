'use client';
import { User } from "@/constants/types";
import { useState } from "react";

const colors = [
  '#1B4D3E', // Dark Emerald
  '#8B1A1A', // Dark Crimson
  '#1C3A5C', // Dark Navy
  '#5C1A3A', // Dark Burgundy
];

export const UserBox = ({ user }: { user: User }) => {
  const { email } = user;
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const index = email.length % colors.length;

  if (!mounted) return null;
  
  return (
    <div className="flex items-center justify-between w-full h-full relative group">
      <button 
        className="cursor-pointer w-full h-full text-white" 
        style={{ backgroundColor: colors[index] }}
        onClick={() => setIsOpen(!isOpen)}
      >
        {email.charAt(0).toUpperCase()}
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200 top-full">
          <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-200">
            {email}
          </div>
          
          <button 
            className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            onClick={() => {
              // Navigate to dashboard
              window.location.href = '/dashboard';
            }}
          >
            Go to Dashboard
          </button>
          
          <button 
            className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            onClick={() => {
              // Handle logout
              // Example: signOut() or clear session
              console.log('Logout clicked');
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};