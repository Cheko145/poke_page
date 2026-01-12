import Link from 'next/link';
import Image from 'next/image';
import { SimplePoke } from '@/lib/pokeApi';

interface Props {
  pokemon: SimplePoke;
}

export default function PokemonCard({ pokemon }: Props) {
  return (
    <Link 
      href={`/pokemon/${pokemon.id}`} 
      className="group relative block overflow-hidden rounded-[2rem] bg-white p-6 shadow-lg transition-all hover:-translate-y-2 hover:shadow-2xl ring-1 ring-slate-100"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-slate-50 to-slate-100 opacity-50 group-hover:scale-150 transition-transform duration-500" />
      
      <span className="absolute top-4 left-6 text-3xl font-black text-slate-100 group-hover:text-red-50 transition-colors">
        #{pokemon.id.toString().padStart(3, '0')}
      </span>

      <div className="relative z-10 mx-auto h-32 w-32 drop-shadow-xl group-hover:scale-110 transition-transform duration-300">
        <Image 
          src={pokemon.image} 
          alt={pokemon.name}
          fill
          className="object-contain"
          sizes="200px"
        />
      </div>
      
      <div className="relative z-10 mt-4 text-center">
        <h2 className="text-xl font-bold capitalize text-slate-700 group-hover:text-red-600 transition-colors">
          {pokemon.name}
        </h2>
        <p className="text-xs font-medium text-slate-400 uppercase tracking-widest mt-1">
          Ver Detalles
        </p>
      </div>
    </Link>
  );
}