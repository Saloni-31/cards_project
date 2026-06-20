import React, { useState, useEffect } from 'react';

export default function CardManager() {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Helper function to fetch a single random user/item from an API
  const fetchSingleCardData = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    const data = await response.json();
    const user = data.results[0];
    
    // Map the API data to a clean, consistent object structure
    return {
      id: user.login.uuid,
      title: `${user.name.first} ${user.name.last}`,
      subtitle: user.email,
      image: user.picture.medium,
    };
  };

  // Initial load: Fill the deck with 3 cards
  useEffect(() => {
    const initialLoad = async () => {
      setLoading(true);
      try {
        const cardPromises = [fetchSingleCardData(), fetchSingleCardData(), fetchSingleCardData()];
        const initialCards = await Promise.all(cardPromises);
        setCards(initialCards);
      } catch (err) {
        setError('Failed to load initial cards.');
      } finally {
        setLoading(false);
      }
    };

    initialLoad();
  }, []);

  // Delete handler: Removes target card and immediately fetches a replacement
  const handleDelete = async (idToRemove) => {
    // 1. Instantly remove the card from the UI for a snappy user experience
    setCards((prevCards) => prevCards.filter((card) => card.id !== idToRemove));

    // 2. Fetch a new card to take its place
    try {
      const newCard = await fetchSingleCardData();
      setCards((prevCards) => [...prevCards, newCard]);
    } catch (err) {
      console.error('Failed to fetch a replacement card:', err);
    }
  };

  if (loading && cards.length === 0) return <p>Loading cards...</p>;
  if (error && cards.length === 0) return <p>{error}</p>;

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Dynamic Card Deck</h1>
      <div style={styles.grid}>
        {cards.map((card) => (
          <div key={card.id} style={styles.card}>
            <button 
              onClick={() => handleDelete(card.id)} 
              style={styles.closeButton}
              aria-label="Delete card"
            >
              &times;
            </button>
            <img src={card.image} alt={card.title} style={styles.avatar} />
            <h3 style={styles.title}>{card.title}</h3>
            <p style={styles.subtitle}>{card.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Basic inline styles for demonstration purposes
const styles = {
  container: { padding: '20px', fontFamily: 'Arial, sans-serif', textAlign: 'center' },
  heading: { marginBottom: '20px', color: '#333' },
  grid: { display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' },
  card: {
    position: 'relative',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '24px',
    width: '220px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    backgroundColor: '#fff'
  },
  closeButton: {
    position: 'absolute',
    top: '8px',
    right: '12px',
    background: 'none',
    border: 'none',
    fontSize: '20px',
    cursor: 'pointer',
    color: '#999',
  },
  avatar: { borderRadius: '50%', width: '72px', height: '72px', marginBottom: '12px' },
  title: { margin: '8px 0 4px 0', fontSize: '18px' },
  subtitle: { margin: '0', color: '#666', fontSize: '14px', wordBreak: 'break-all' }
};
