// @ts-nocheck
import { useState } from "react";
import Section from "./components/Section";
import Info from "./components/Info";

export default function PokemonSearch() {
  const [query, setQuery] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${query.toLowerCase().trim()}`
      );
      if (!res.ok) throw new Error("Pokémon não encontrado");
      const data = await res.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function getLevelUpMoves(pokemon) {
    if (!pokemon?.moves) return [];
    return pokemon.moves
      .map((m) => {
        const detail = m.version_group_details.find(
          (d) =>
            d.version_group.name === "scarlet-violet" &&
            d.move_learn_method.name === "level-up"
        );
        return detail ? { name: m.move.name, level: detail.level_learned_at } : null;
      })
      .filter(Boolean)
      .sort((a, b) => a.level - b.level);
  }

  const levelUpMoves = getLevelUpMoves(pokemon);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8 flex justify-between items-center">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/3840px-International_Pok%C3%A9mon_logo.svg.png"
            width="150px"
          />
          <p className="text-slate-400 mt-2">Digite o nome ou ID de um Pokémon</p>
        </header>

        <form onSubmit={handleSearch} className="flex gap-3 mb-8">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex: heatran, pikachu, 485..."
            className="flex-1 px-4 py-3 rounded-xl bg-slate-800 text-white border border-[#213f76] border-2 focus:outline-none focus:ring-2 focus:ring-red-400 placeholder-slate-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="cursor-pointer px-6 py-3 rounded-xl bg-[#fdc904] hover:bg-[#c79e07] border-[#213f76] border-2 disabled:opacity-50 text-white font-semibold transition"
          >
            {loading ? "Buscando..." : "Buscar"}
          </button>
        </form>

        {error && (
          <div className="bg-red-900/40 border border-red-500 text-red-200 rounded-xl p-4 mb-6">
            {error}
          </div>
        )}

        {/* Card do Pokémon */}
        {pokemon && (
          <div className="bg-slate-800/70 backdrop-blur rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-gradient-to-r from-red-500/20 to-yellow-500/10">
              <img
                src={
                  pokemon.sprites?.other?.["official-artwork"]?.front_default ||
                  pokemon.sprites?.front_default
                }
                alt={pokemon.name}
                className="w-40 h-40 object-contain drop-shadow-lg"
              />
              <div className="text-center md:text-left">
                <span className="text-slate-400 text-sm font-mono text-xl">
                  #{String(pokemon.id).padStart(3, "0")}
                </span>
                <h2 className="text-4xl font-bold text-white capitalize">
                  {pokemon.name.toUpperCase()}
                </h2>
                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                  {pokemon.types?.map((t) => (
                    <span
                      key={t.type.name}
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-slate-700 text-slate-200"
                    >
                      {t.type.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats básicos */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 border-t border-slate-700">
              <Info label="Altura" value={`${(pokemon.height / 10).toFixed(1)} m`} />
              <Info label="Peso" value={`${(pokemon.weight / 10).toFixed(1)} kg`} />
              <Info label="Exp. Base" value={pokemon.base_experience ?? "—"} />
              <Info label="Ordem" value={pokemon.order ?? "—"} />
            </div>

            {/* Habilidades */}
            <Section title="Habilidades">
              <div className="flex flex-wrap gap-2">
                {pokemon.abilities?.map((a) => (
                  <span
                    key={a.ability.name}
                    className={`px-3 py-1 rounded-lg text-sm capitalize ${
                      a.is_hidden
                        ? "bg-purple-700/40 text-purple-200 border border-purple-500"
                        : "bg-slate-700 text-slate-200"
                    }`}
                  >
                    {a.ability.name}
                    {a.is_hidden && (
                      <span className="ml-2 text-xs opacity-75">(oculta)</span>
                    )}
                  </span>
                ))}
              </div>
            </Section>

            <Section title="Golpes por nível (Scarlet/Violet)">
              {levelUpMoves.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {levelUpMoves.map((m) => (
                    <div
                      key={m.name}
                      className="flex justify-between bg-slate-700/50 rounded-lg px-3 py-2 text-sm"
                    >
                      <span className="capitalize text-slate-200">{m.name}</span>
                      <span className="text-slate-400 font-mono">Nv. {m.level}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-400 text-sm">
                  Nenhum golpe por level-up encontrado nessa versão.
                </p>
              )}
            </Section>

            {pokemon.sprites && (
              <Section title="Sprites">
                <div className="flex flex-wrap gap-4">
                  {[
                    ["Frontal", pokemon.sprites.front_default],
                    ["Costas", pokemon.sprites.back_default],
                    ["Shiny", pokemon.sprites.front_shiny],
                    ["Shiny costas", pokemon.sprites.back_shiny],
                  ]
                    .filter(([, src]) => src)
                    .map(([label, src]) => (
                      <div key={label} className="text-center">
                        <img
                          src={src}
                          alt={label}
                          className="w-20 h-20 [image-rendering:pixelated]"
                        />
                        <span className="text-xs text-slate-400">{label}</span>
                      </div>
                    ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}