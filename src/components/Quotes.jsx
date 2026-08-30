import { useEffect, useState } from "react";
import "../App.css";

function Quotes() {
  const [quotes, setQuotes] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((response) => response.json())
      .then((data) => setQuotes(data.quotes));
  }, []);

  return (
    <div className="quotes-container">
      <h1>Quotes</h1>

      <div className="quotes-list">
        {quotes.map((item) => (
          <div className="quote-card" key={item.id}>
            <p>"{item.quote}"</p>
            <h3>— {item.author}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Quotes;