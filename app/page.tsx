"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";

interface ICharacterProps {
  id: number;
  name: string;
  gender: string;
  species: string;
  status: string;
  type: string;
  image: string;
  created: Date;
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [characters, setCharacters] = useState<ICharacterProps[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch() {
    if (!search) return;

    setLoading(true);
    setCharacters([]);
    setError(null);

    try {
      const { data } = await axios.get(`http://localhost:3333/episode/${search}`);

      setCharacters(data.characters);
    } catch (err) {
      const axiosError = err as AxiosError<{ message: string }>;
      
      setError(axiosError.response?.data.message || "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  }

  const skeletons = Array.from({ length: 10 });

  return (
    <main className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Rick and Morty Explorer
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-start gap-3 justify-center mb-6 w-full">
        <div className="flex flex-col w-full sm:w-80">
          <input
            className="px-4 py-2 rounded-lg w-full border border-slate-600 focus:border-green-400 focus:ring-1 focus:ring-green-400 outline-none transition"
            placeholder="Digite o nome do episódio"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          {error && (
            <p className="text-red-500 mt-1 text-sm">{error}</p>
          )}
        </div>

        <button
          onClick={handleSearch}
          className="bg-green-400 text-black px-6 py-2 rounded-lg font-semibold mt-0 sm:mt-0"
        >
          Buscar
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {loading
          ? skeletons.map((_, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-xl animate-pulse bg-slate-700 aspect-square"
              >
                <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-black/50 to-transparent p-2"></div>
              </div>
            ))
          : characters.map((char) => (
              <div
                key={char.id}
                className="relative overflow-hidden rounded-xl group cursor-pointer"
              >
                <img
                  src={char.image}
                  alt={char.name}
                  className="w-full aspect-square object-cover transform transition duration-300 group-hover:scale-110"
                />

                <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-2 text-white">
                  <h3 className="font-bold text-sm truncate">{char.name}</h3>

                  <p className="text-xs opacity-80 truncate">
                    {char.status} - {char.species}
                  </p>

                  <p className="text-xs opacity-80 truncate">
                    Criado em: {new Date(char.created).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            ))}
      </div>
    </main>
  );
}