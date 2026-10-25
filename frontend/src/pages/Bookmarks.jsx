import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import bookmarkService from '../services/bookmarkService';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchBookmarks();
    // eslint-disable-next-line
  }, []);

  const fetchBookmarks = async () => {
    try {
      if (!user || !user.token) return;
      const data = await bookmarkService.getBookmarks(user.token);
      setBookmarks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError('Failed to fetch bookmarks');
      setBookmarks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await bookmarkService.deleteBookmark(id, user.token);
      setBookmarks(bookmarks.filter(b => b._id !== id));
    } catch (err) {
      alert('Failed to delete bookmark');
    }
  };

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading bookmarks...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', color: '#24292e' }}>Saved Bookmarks</h2>
      {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
      
      {bookmarks.length === 0 ? (
        <p style={{ color: '#586069' }}>You have no saved bookmarks yet.</p>
      ) : (
        <div style={{ display: 'grid', gap: '15px' }}>
          {bookmarks.map(bookmark => (
            <div key={bookmark._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #e1e4e8', padding: '1.5rem', borderRadius: '8px', backgroundColor: 'white' }}>
              <div>
                <h3 style={{ margin: 0 }}>
                  <a href={bookmark.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#0366d6' }}>{bookmark.name}</a>
                </h3>
                <p style={{ color: '#586069', margin: '0.5rem 0' }}>{bookmark.description}</p>
                <div style={{ fontSize: '0.9rem', color: '#586069' }}>
                  ★ {bookmark.stars?.toLocaleString() || 0}
                </div>
              </div>
              <button 
                onClick={() => handleDelete(bookmark._id)}
                style={{ padding: '0.5rem 1rem', backgroundColor: '#cb2431', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
