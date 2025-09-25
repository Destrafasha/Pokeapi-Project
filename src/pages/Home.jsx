import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./../App.css";

function Home() {
  const [pokemons, setPokemons] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=20")
      .then((res) => res.json())
      .then(async (data) => {
        const detailedData = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            const details = await res.json();
            return {
              name: pokemon.name,
              image: details.sprites.front_default,
            };
          })
        );
        setPokemons(detailedData);
      });
  }, []);

  return (
    <div className="container">
      <h1 className="title">List Pokémon</h1>
      <div className="pokemon-list">
        {pokemons.map((pokemon, index) => (
          <div
            key={index}
            className="pokemon-card"
            onClick={() => navigate(`/pokemon/${pokemon.name}`)}
          >
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;