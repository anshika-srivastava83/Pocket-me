import React, { useState } from 'react';
import { supabase } from './supabaseClient';

function ResetPassword({ onDone }) {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setMessage(error.message);
      setBusy(false);
      return;
    }
    window.history.replaceState(null, '', window.location.pathname);
    onDone();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface p-4">
      <form onSubmit={submit} className="nb-panel w-full max-w-sm space-y-4 p-6">
        <h1 className="font-mono text-xl font-bold uppercase tracking-wider">New password</h1>
        <p className="nb-label">Choose a new password for your account</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="New password"
          required
          minLength={6}
          className="nb-input"
        />
        {message && <p className="text-sm font-bold text-accent">{message}</p>}
        <button type="submit" disabled={busy} className="nb-btn nb-btn-accent w-full">
          {busy ? 'Please wait' : 'Save password'}
        </button>
      </form>
    </div>
  );
}

export default ResetPassword;