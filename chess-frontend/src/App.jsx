import React, { useState, useEffect } from 'react';
import { api } from './api';
import ChessGame from './components/ChessGame';
import './App.css';
import { Chess } from 'chess.js';

function App() {
  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  
  const [whitePlayer, setWhitePlayer] = useState('');
  const [blackPlayer, setBlackPlayer] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    api.getMatches()
      .then(data => {
        setMatches(data);
        const active = data.find(m => m.status === 'active');
        if (active) setSelectedMatch(active);
      })
      .catch(err => console.error(err));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!whitePlayer || !blackPlayer || !date) return alert('Заполните все поля');

    try {
      const newMatch = await api.createMatch(whitePlayer, blackPlayer, date);
      setMatches([...matches, newMatch]);
      setWhitePlayer(''); setBlackPlayer(''); setDate('');
      setSelectedMatch(newMatch);
    } catch (err) {
      alert('Ошибка при создании');
    }
  };

  const handleArchive = async (e, id) => {
    e.stopPropagation();
    try {
      const updatedMatch = await api.archiveMatch(id);
      setMatches(matches.map(m => m.id === id ? updatedMatch : m));
      if (selectedMatch?.id === id) {
        setSelectedMatch(updatedMatch);
      }
    } catch (err) {
      alert('Ошибка при архивации');
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await api.deleteMatch(id);
      setMatches(matches.filter(m => m.id !== id));
      if (selectedMatch?.id === id) {
        setSelectedMatch(null);
      }
    } catch (err) {
      alert('Ошибка при удалении');
    }
  };

  const handleMove = async (newFen) => {
    if (!selectedMatch) return;
    try {
      const updatedMatch = await api.updateMatchFen(selectedMatch.id, newFen);
      setMatches(matches.map(m => m.id === selectedMatch.id ? updatedMatch : m));
      setSelectedMatch(updatedMatch);
    } catch (err) {
      console.error('Ошибка при ходе');
    }
  };

  const activeMatches = matches.filter(m => m.status === 'active');
  const archiveMatches = matches.filter(m => m.status === 'archive');

  return (
    <div className="dashboard-layout">
      <header className="app-header">
        <h1>Шахматный Портал: Дашборд партий</h1>
      </header>

      <main className="dashboard-grid">
        <section className="ui-widget board-widget">
          <h2 className="widget-title">Игровое поле</h2>
          <div className="board-container">
            {selectedMatch ? (
              <ChessGame 
                fen={selectedMatch.fen} 
                onMove={handleMove} 
                isReadOnly={selectedMatch.status === 'archive'} 
              />
            ) : (
              <p className="placeholder-text">Выберите партию для отображения на доске</p>
            )}
          </div>
        </section>

        <div className="controls-area">
          
          <section className="ui-widget">
            <h2 className="widget-title">Организовать матч</h2>
            <form onSubmit={handleCreate} className="compact-form">
              <input type="text" placeholder="Имя белых" value={whitePlayer} onChange={e => setWhitePlayer(e.target.value)} />
              <input type="text" placeholder="Имя черных" value={blackPlayer} onChange={e => setBlackPlayer(e.target.value)} />
              <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              <button type="submit" className="btn-create">Создать игру</button>
            </form>
          </section>

          <section className="ui-widget">
            <h2 className="widget-title">В процессе</h2>
            <div className="active-games-grid">
              {activeMatches.map(m => {
                const gameCheck = new Chess(m.fen);
                const isMate = gameCheck.isCheckmate();

                return (
                  <div key={m.id} className={`game-card ${selectedMatch?.id === m.id ? 'active-selection' : ''}`} onClick={() => setSelectedMatch(m)}>
                    <div className="card-content">
                      <span className="players">{m.whitePlayer} vs {m.blackPlayer}</span>
                      <span className="game-date">{m.date}</span>
                      {isMate && <span className="mate-badge">Мат на доске!</span>}
                    </div>
                    
                    <button 
                      className={`btn-archive ${isMate ? 'highlight-mate' : ''}`} 
                      onClick={(e) => handleArchive(e, m.id)}
                    >
                      В архив
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="ui-widget">
            <h2 className="widget-title">Завершенные</h2>
            <div className="archive-tags">
              {archiveMatches.map(m => (
                <div key={m.id} className={`archive-pill ${selectedMatch?.id === m.id ? 'active-selection' : ''}`} onClick={() => setSelectedMatch(m)}>
                  <span>{m.whitePlayer} vs {m.blackPlayer}</span>
                  <button className="btn-delete" onClick={(e) => handleDelete(e, m.id)}>Удалить</button>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}

export default App;