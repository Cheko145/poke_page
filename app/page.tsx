// app/page.tsx
import { getPokeList, REGIONS } from '@/lib/pokeApi';
import PokemonCard from './components/pokeCard';
import Link from 'next/link';

interface Props {
  searchParams: Promise<{ region?: string }>;
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const currentRegion = params.region || 'kanto';
  const pokemons = await getPokeList(currentRegion as any);
  
  const regionKeys = Object.keys(REGIONS);

  return (
    <main className="min-h-screen bg-slate-50 relative overflow-hidden">
      
      <div className="absolute -top-64 -right-64 w-[800px] h-[800px] bg-gradient-to-b from-red-50 to-slate-100 rounded-full opacity-50 pointer-events-none border-[60px] border-white"></div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        
        <header className="mb-16 text-center md:text-left">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-slate-900 mb-2">
            POKÉDEX
            <span className="text-red-600 inline-block animate-pulse">.</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium tracking-widest uppercase">
            Base de datos de investigación
          </p>
        </header>

        <nav className="mb-12 flex flex-wrap justify-center md:justify-start gap-4 p-2 bg-white/50 backdrop-blur-sm rounded-full inline-block shadow-sm border border-slate-200/50">
          {regionKeys.map((region) => {
            const isActive = currentRegion === region;
            return (
              <Link
                key={region}
                href={`/?region=${region}`}
                className={`
                  px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-all duration-300
                  ${isActive 
                    ? 'bg-red-600 text-white shadow-lg shadow-red-200 scale-105' 
                    : 'bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  }
                `}
              >
                {region}
              </Link>
            );
          })}
        </nav>

        {/* GRID DE TARJETAS: Flotando sobre el fondo */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 perspective-1000">
          {pokemons.map((pokemon, index) => (
            // Un pequeño delay en la animación de entrada para cada tarjeta
            <div key={pokemon.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 50}ms` }}>
               <PokemonCard pokemon={pokemon} />
            </div>
          ))}
        </div>

      </div>

    </main>
  );
}