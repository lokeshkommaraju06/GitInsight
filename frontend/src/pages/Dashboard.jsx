import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import githubService from '../services/githubService';
import historyService from '../services/historyService';
import bookmarkService from '../services/bookmarkService';
import LanguagePieChart from '../components/LanguagePieChart';
import CommitActivityChart from '../components/CommitActivityChart';

const Dashboard = () => {
  const [query, setQuery] = useState('');
  const [repo, setRepo] = useState(null);
  const [languages, setLanguages] = useState(null);
  const [commits, setCommits] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const [bookmarkMsg, setBookmarkMsg] = useState('');
  
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchHistory();
    // eslint-disable-next-line
  }, []);

  const fetchHistory = async () => {
    try {
      if (!user || !user.token) return;
      const data = await historyService.getHistory(user.token);
      if (Array.isArray(data)) {
        setRecentSearches(data);
      } else {
        setRecentSearches([]);
      }
    } catch (err) {
      console.error('Error fetching history', err);
      setRecentSearches([]);
    }
  };

  const handleSearch = async (e, searchStr = query) => {
    if (e) e.preventDefault();
    if (!searchStr) return;

    if (!searchStr.includes('/')) {
      setError('Please enter the repository in "owner/repository" format (e.g., facebook/react, microsoft/vscode)');
      return;
    }

    setLoading(true);
    setError('');
    setRepo(null);
    setLanguages(null);
    setCommits(null);
    setBookmarkMsg('');
    setQuery(searchStr);

    try {
      const data = await githubService.getRepository(searchStr, user.token);
      setRepo(data);
      
      // Fetch charts data in parallel
      const [langData, commitsData] = await Promise.all([
        githubService.getLanguages(searchStr, user.token).catch(() => null),
        githubService.getCommits(searchStr, user.token).catch(() => null)
      ]);
      
      setLanguages(langData);
      setCommits(commitsData);
      
      fetchHistory(); // Refresh history
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching repository');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveBookmark = async () => {
    try {
      await bookmarkService.addBookmark({
        repoId: repo.id,
        name: repo.fullName,
        description: repo.description,
        stars: repo.stars,
        url: repo.url
      }, user.token);
      setBookmarkMsg('Saved to bookmarks!');
    } catch (err) {
      setBookmarkMsg(err.response?.data?.message || 'Error saving bookmark');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem', color: '#24292e' }}>Dashboard</h2>
      
      <form onSubmit={(e) => handleSearch(e, query)} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any public GitHub repo (e.g., facebook/react)" 
          style={{ flex: 1, padding: '0.75rem', borderRadius: '4px', border: '1px solid #e1e4e8', outline: 'none' }}
          required
        />
        <button type="submit" disabled={loading} style={{ padding: '0.75rem 1.5rem', backgroundColor: '#2ea44f', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      <div style={{ marginBottom: '15px', display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', color: '#586069' }}>Popular:</span>
        {['facebook/react', 'microsoft/vscode', 'nodejs/node', 'tailwindlabs/tailwindcss'].map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => handleSearch(null, example)}
            style={{
              fontSize: '0.8rem',
              padding: '3px 10px',
              backgroundColor: '#f1f8ff',
              color: '#0366d6',
              border: '1px solid #c8e1ff',
              borderRadius: '12px',
              cursor: 'pointer'
            }}
          >
            {example}
          </button>
        ))}
      </div>

      {Array.isArray(recentSearches) && recentSearches.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <span style={{ color: '#586069', fontSize: '0.9rem', marginRight: '10px' }}>Recent Searches:</span>
          {recentSearches.map(item => (
            <span 
              key={item._id || item.query} 
              onClick={() => handleSearch(null, item.query)}
              style={{ cursor: 'pointer', color: '#0366d6', marginRight: '15px', fontSize: '0.9rem', textDecoration: 'underline' }}
            >
              {item.query}
            </span>
          ))}
        </div>
      )}

      {error && <div style={{ backgroundColor: '#ffeef0', color: '#cb2431', padding: '1rem', borderRadius: '4px', border: '1px solid #ffdce0', marginBottom: '20px' }}>{error}</div>}

      {repo && (
        <div style={{ border: '1px solid #e1e4e8', padding: '1.5rem', borderRadius: '8px', backgroundColor: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <img src={repo.ownerAvatar} alt="Owner" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
              <div>
                <h3 style={{ color: '#0366d6', margin: 0 }}>{repo.name}</h3>
                <small style={{ color: '#586069' }}>by {repo.owner}</small>
              </div>
            </div>
            <div>
              <button onClick={handleSaveBookmark} style={{ padding: '0.5rem 1rem', backgroundColor: '#fafbfc', color: '#24292e', border: '1px solid #d1d5da', borderRadius: '4px', cursor: 'pointer', fontWeight: '500' }}>
                Save Repository
              </button>
              {bookmarkMsg && <div style={{ fontSize: '0.8rem', color: bookmarkMsg.includes('Saved') ? '#2ea44f' : '#cb2431', marginTop: '5px', textAlign: 'right' }}>{bookmarkMsg}</div>}
            </div>
          </div>
          <p style={{ color: '#24292e', marginBottom: '1.5rem' }}>{repo.description}</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', color: '#586069', marginBottom: '2rem' }}>
            <div><strong>Language:</strong> {repo.language || 'N/A'}</div>
            <div><strong>Stars:</strong> {repo.stars.toLocaleString()}</div>
            <div><strong>Forks:</strong> {repo.forks.toLocaleString()}</div>
            <div><strong>Open Issues:</strong> {repo.openIssues.toLocaleString()}</div>
            <div style={{ gridColumn: 'span 2' }}><strong>Last Updated:</strong> {new Date(repo.lastUpdated).toLocaleDateString()}</div>
          </div>

          {/* CHARTS SECTION */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', borderTop: '1px solid #e1e4e8', paddingTop: '1.5rem' }}>
            <div style={{ flex: '1 1 300px' }}>
              {languages && <LanguagePieChart languages={languages} />}
            </div>
            <div style={{ flex: '2 1 400px' }}>
              {commits && <CommitActivityChart commits={commits} />}
            </div>
          </div>
          
          <div style={{ marginTop: '1.5rem', borderTop: '1px solid #e1e4e8', paddingTop: '1rem' }}>
            <a href={repo.url} target="_blank" rel="noreferrer" style={{ color: '#0366d6', textDecoration: 'none', fontWeight: 'bold' }}>View on GitHub →</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
