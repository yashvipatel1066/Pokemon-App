import { useEffect, useState } from "react";
import { PokemonCard } from "./PokemonCard";


export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
    const[loading , setLoading] = useState(true);
    const[error , setError] = useState(null);
    const[search , setSearch] = useState("");

  const API = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();

      // fetch details for each pokemon
      const PokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        return await res.json();
      });

      const detailedResponses = await Promise.all(PokemonData);
      setPokemon(detailedResponses);
      setLoading(false);
    } catch (error) {
      console.log("error fetching Pokémon:", error);
      setLoading(false);
      setError(error);
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const searchData = pokemon.filter((curPokemon) =>
    curPokemon.name.toLowerCase().includes(search.toLowerCase())
  );


  if(loading){
    return(
        <div>
            <h1>Loading...</h1>
        </div>
    )
  }

  if(error){
    return(
        <div>
            <h1>{error.message}</h1>
        </div>
    )
  }

  return (
    <section className="container">
      <header>
        <h1>Let's Catch Pokémon</h1>
      </header>
      <div className="pokemon-search">
          <input
            type="text"
            placeholder="search Pokemon"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      <div>
        <ul className="cards">
          {pokemon.length === 0 ? (
            <p>Loading...</p>
          ) : (
            searchData.map((curPokemon) => (
              <PokemonCard
                key={curPokemon.id}
                pokemonData={curPokemon} // ✅ consistent naming
              />
            ))
          )}
        </ul>
      </div>
    </section>
  );
};
