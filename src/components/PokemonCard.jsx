import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function PokemonCard({ name, url }) {
  const [image, setImage] = useState("");

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setImage(data.sprites.front_default));
  }, [url]);

  return (
    <Link to={`/pokemon/${name}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div style={{ border: "1px solid gray", borderRadius: "10px", padding: "10px", textAlign: "center" }}>
        <img src={image} alt={name} />
        <h3 style={{ textTransform: "capitalize", color: "blue" }}>{name}</h3>
      </div>
    </Link>
  );
}

export default PokemonCard;