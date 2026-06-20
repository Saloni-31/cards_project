import React, { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [cardData, setCardData] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const apiUrl = 'https://jsonplaceholder.typicode.com/posts'; 

    fetch(apiUrl)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setCardData(data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Conditional rendering based on API status
  if (loading) return <div className="status">Loading cards...</div>;
  if (error) return <div className="status error">Error: {error}</div>;

  return (
    <div className="card-container">
      {cardData.map((card) => (
        <div className="card" key={card.id || card._id}>
          <img src="https://www.magnific.com/free-photos-vectors/office" alt={card.title} className="card-img" />
          <div className="card-body">
            <h3 className="card-title">{card.title}</h3>
            <p className="card-text">{card.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
