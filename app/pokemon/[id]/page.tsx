import { getPokeDetail as getPokeDetail } from '@/lib/pokeApi';
import Link from 'next/link';
import Image from 'next/image';
import { TYPE_COLORS, BG_COLORS } from '@/lib/utils'; 
interface Props {
  params: Promise<{ id: string }>;
}

export default async function PokemonDetail({ params }: Props) {
  const { id } = await params;
  const pokemon = await getPokeDetail(id);
  
  const mainType = pokemon.types[0];
  const bgGradient = BG_COLORS[mainType] || BG_COLORS.default;
  const typeColor = TYPE_COLORS[mainType] || 'bg-gray-500';

  return (
    <div className={`min-h-screen bg-gradient-to-br ${bgGradient} flex items-center justify-center p-4 md:p-8`}>
      
      <div className="w-full max-w-5xl bg-white/90 backdrop-blur-md rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row relative">
        
       
        <Link href="/" className="absolute top-6 right-8 z-20 bg-white/20 hover:bg-white/40 p-2 rounded-full backdrop-blur transition">
          <span className="text-2xl">✖</span>
        </Link>

        <div className="md:w-1/2 p-10 flex flex-col items-center justify-center relative overflow-hidden">

          <div className={`absolute w-[500px] h-[500px] rounded-full opacity-20 blur-3xl ${typeColor} -top-20 -left-20`}></div>
          
          <div className="relative w-72 h-72 md:w-96 md:h-96 z-10 animate-fade-in-up">
            <Image 
              src={pokemon.image} 
              alt={pokemon.name} 
              fill 
              className="object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.4)] hover:scale-105 transition-transform duration-500"
              priority
            />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900/10 absolute bottom-0 select-none uppercase tracking-tighter">
            {pokemon.name}
          </h1>
        </div>

        <div className="md:w-1/2 p-8 md:p-12 bg-white">
          <div className="flex justify-between items-end mb-6">
            <h1 className="text-4xl md:text-5xl font-black capitalize text-slate-800 tracking-tight">
              {pokemon.name}
            </h1>
            <span className="text-2xl font-bold text-slate-300">#{pokemon.id.toString().padStart(3, '0')}</span>
          </div>

          <div className="flex gap-3 mb-10">
            {pokemon.types.map((type) => (
              <span 
                key={type} 
                className={`${TYPE_COLORS[type] || 'bg-gray-500'} px-6 py-2 rounded-full text-white font-bold uppercase text-sm tracking-wider shadow-md`}
              >
                {type}
              </span>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-400 uppercase tracking-widest border-b pb-2">Stats Base</h3>
            {pokemon.stats.map((stat) => (
              <div key={stat.name} className="group">
                <div className="flex justify-between mb-2">
                  <span className="font-bold text-slate-600 capitalize text-sm">{stat.name.replace('-', ' ')}</span>
                  <span className="font-bold text-slate-900">{stat.value}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${typeColor} opacity-80 group-hover:opacity-100 transition-all duration-1000 ease-out`} 
                    style={{ width: `${Math.min(stat.value, 150) / 1.5}%` }} 
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}