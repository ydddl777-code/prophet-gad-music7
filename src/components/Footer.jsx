import React from 'react';
import EmailSignupForm from './EmailSignupForm';

export default function Footer() {
  return (
    <footer className="bg-white border-t-2 mt-16" style={{ borderTopColor: '#C9A84C' }}>
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col items-center gap-6">
        <EmailSignupForm />
        <div className="w-16 h-px" style={{ backgroundColor: '#C9A84C' }} />
        <p className="text-sm text-slate-700 text-center">
          © 2026 Remnant Seed Labs LLC · Thread Bear Music · Prophet Gad
        </p>
      </div>
    </footer>
  );
}