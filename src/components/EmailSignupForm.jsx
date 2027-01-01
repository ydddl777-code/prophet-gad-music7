import React, { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';

export default function EmailSignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and your email address.');
      return;
    }
    setSaving(true);
    try {
      await base44.entities.EmailSubscriber.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        source: 'footer',
      });
      setDone(true);
    } catch {
      setError('Sorry, we could not save your sign-up. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (done) {
    return (
      <div className="flex items-start gap-2 text-left max-w-md">
        <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-slate-700">
          Thank you, {name}. You are on the list. Watch your inbox for new music and prophecy from Prophet Gad.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md text-left">
      <p className="text-xl font-bold text-[#2f4a3a] mb-1 flex items-center gap-2">
        <Mail className="w-5 h-5" style={{ color: '#2f4a3a' }} />
        Join the mailing list
      </p>
      <p className="text-base text-[#3a5c47] mb-3">
        New songs, prophecies and releases. We never share your email.
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          className="bg-white border-slate-300 text-slate-900 h-11"
        />
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email address"
          aria-label="Your email address"
          className="bg-white border-slate-300 text-slate-900 h-11"
        />
        <Button
          type="submit"
          disabled={saving}
          className="h-11 px-5 text-white font-semibold shrink-0"
          style={{ backgroundColor: '#2f4a3a' }}
        >
          {saving ? 'Saving...' : 'Sign Up'}
        </Button>
      </div>
      {error && <p className="text-base text-red-700 mt-2">{error}</p>}
    </form>
  );
}