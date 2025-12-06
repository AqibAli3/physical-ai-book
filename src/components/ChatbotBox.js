import React, { useState } from 'react';

export default function ChatbotBox() {
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [agent, setAgent] = useState('ask');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    setLoading(true);
    let url = '';
    if (agent === 'translate') {
      url = `http://127.0.0.1:8000/translate?text=${query}`;
    } else if (agent === 'math') {
      url = `http://127.0.0.1:8000/math?expression=${query}`;
    } else if (agent === 'search') {
      url = `http://127.0.0.1:8000/search?query=${query}`;
    } else if (agent === 'personalized_ask') {
      url = `http://127.0.0.1:8000/personalized_ask?query=${query}`;
    } else {
      url = `http://127.0.0.1:8000/ask?query=${query}`;
    }

    const res = await fetch(url);
    const data = await res.json();
    setAnswer(data.answer || data.translated);
    setLoading(false);
  };

  return (
    <div style={{ padding: '1rem', border: '2px solid #4CAF50', borderRadius: '10px', background: '#fdfdfd' }}>
      <h3 style={{ color: '#4CAF50' }}>📖 Smart Book Assistant</h3>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type your question..."
        style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem' }}
      />
      <button onClick={handleAsk} style={{ marginBottom: '0.5rem', background: '#4CAF50', color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: '5px' }}>
        Ask
      </button>

      <select
        value={agent}
        onChange={(e) => setAgent(e.target.value)}
        style={{ marginBottom: '1rem', width: '100%', padding: '0.5rem' }}
      >
        <option value="ask">Ask Book</option>
        <option value="math">Math Solver</option>
        <option value="translate">Translate to Urdu</option>
        <option value="search">Search</option>
        <option value="personalized_ask">Personalized Ask</option>
      </select>

      {loading && <div style={{ marginTop: '1rem', color: '#888' }}>⏳ Processing your request...</div>}

      {answer && (
        <div style={{
          marginTop: '1rem',
          background: agent === 'translate' ? '#e8f5e9' : '#f9f9f9',
          padding: '1rem',
          borderRadius: '8px'
        }}>
          <strong>Answer:</strong> {answer}
        </div>
      )}
    </div>
  );
}
