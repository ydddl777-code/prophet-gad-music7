import React from 'react';
import EmailSignupForm from './EmailSignupForm';

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 mt-4" style={{ borderTopColor: '#9bb8a3' }}>
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col items-center gap-6">
        <EmailSignupForm />
        <div className="w-16 h-px" style={{ backgroundColor: '#9bb8a3' }} />
        <p className="text-base text-[#3a5c47] text-center">
          © {new Date().getFullYear()} Remnant Seed Labs LLC
        </p>
      </div>
    </footer>
  );
}