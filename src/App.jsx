import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [quote, setQuote] = useState({ content: '', author: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fungsi untuk mengambil data dari API
  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      // 1. Ambil data dari API alternatif yang stabil
      const response = await fetch('https://dummyjson.com/quotes/random');
      
      if (!response.ok) {
        throw new Error('Gagal mengambil data dari server');
      }

      // 2. Definisikan variabel 'data' di sini
      const data = await response.json();

      // 3. Masukkan data ke dalam state (Gunakan data.quote untuk DummyJSON)
      setQuote({ 
        content: data.quote, 
        author: data.author 
      });

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Mengambil quote saat komponen pertama kali muncul
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="container">
      <h1>Quote Hari Ini</h1>
      
      {loading && <p>Sedang memuat...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {!loading && !error && (
        <div className="quote-card">
          <p className="text">"{quote.content}"</p>
          <p className="author">- {quote.author}</p>
        </div>
      )}

      <button onClick={fetchQuote} disabled={loading}>
        Dapatkan Quote Baru
      </button>
    </div>
  );
}

export default App;