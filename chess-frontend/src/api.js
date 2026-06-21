const API_URL = 'http://localhost:8081/api/matches';

export const api = {
  getMatches: async () => {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Ошибка при загрузке данных');
    return await response.json();
  },

  createMatch: async (whitePlayer, blackPlayer, date) => {
    const newMatch = { whitePlayer, blackPlayer, date };
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newMatch)
    });
    if (!response.ok) throw new Error('Ошибка при создании');
    return await response.json();
  },

  updateMatchFen: async (id, fen) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fen })
    });
    if (!response.ok) throw new Error('Ошибка при сохранении хода');
    return await response.json();
  },

  archiveMatch: async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'archive' })
    });
    if (!response.ok) throw new Error('Ошибка при архивации');
    return await response.json();
  },

  deleteMatch: async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Ошибка при удалении');
  }
};