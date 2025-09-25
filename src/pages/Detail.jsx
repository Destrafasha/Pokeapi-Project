import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Detail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));
  }, [name]);

  if (!pokemon) return <p>Loading...</p>;

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <div style={{
        background: "#f8f9fa",
        padding: "30px",
        borderRadius: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: "400px",
        textAlign: "center"
      }}>
        <Link to="/" style={{ textDecoration: "none", color: "blue" }}>⬅ Back</Link>
        <h1 style={{ textTransform: "capitalize", marginBottom: "20px" }}>{pokemon.name}</h1>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} style={{ width: "150px" }} />
        
        <div style={{ marginTop: "20px", textAlign: "left" }}>
          <p><b>Height:</b> {pokemon.height}</p>
          <p><b>Weight:</b> {pokemon.weight}</p>
          <p><b>Base Experience:</b> {pokemon.base_experience}</p>

          <h3>Abilities:</h3>
          <ul>
            {pokemon.abilities.map((ab, index) => (
              <li key={index}>{ab.ability.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Detail;