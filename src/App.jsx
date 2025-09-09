import { useState, useEffect, useMemo } from "react";

function App() {
  const [politicians, setPoliticians] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    fetch("http://localhost:3333/politicians")
      .then((res) => res.json())
      .then((data) => setPoliticians(data))
      .catch((error) => console.error(error));
  }, []);

  const filteredPoliticians = useMemo(() => {
    return politicians.filter((politician) => {
      const inInName = politician.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const inBiography = politician.biography
        .toLowerCase()
        .includes(search.toLowerCase());
      return inInName || inBiography;
    });
  }, [politicians, search]);

  return (
    <div>
      <h1>Lista Politici</h1>
      <input
        type="text"
        placeholder="Cerca per nome o biografia"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="politicians-list">
        {filteredPoliticians.map((politician) => (
          <div className="card" key={politician.id}>
            {" "}
            <img src={politician.image} alt={politician.name} />
            <h2>{politician.name}</h2>
            <p>{politician.position}</p>
            <p>{politician.biography}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
