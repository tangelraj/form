import React, { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Please enter a name.');
      return;
    }
    setSubmittedName(trimmed);
    setName('');
    setError('');
  };

  return (
    <div className="container">
      <h1>Name Form</h1>

      <form onSubmit={handleSubmit} className="name-form" aria-label="Name form">
        <label htmlFor="nameInput">Enter your name</label>
        <input
          id="nameInput"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Alice"
          aria-required="true"
        />

        <div className="buttons">
          <button type="submit">Submit</button>
          <button
            type="button"
            onClick={() => {
              setName('');
              setError('');
            }}
          >
            Clear
          </button>
        </div>

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </form>

      <div className="result">
        {submittedName ? (
          <h2>Hello, {submittedName}!</h2>
        ) : (
          <p className="muted">No name submitted yet.</p>
        )}
      </div>
    </div>
  );
}
