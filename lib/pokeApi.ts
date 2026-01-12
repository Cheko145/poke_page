export const REGIONS={
    kanto: {limit:151, offset:0},
    johto: {limit:100, offset:151},
    hoenn: {limit:135, offset:251},
    sinnoh: {limit:107, offset:386},
    unova: {limit:156, offset:493},
    kalos: {limit:721, offset:649},
    alola: {limit:88, offset:721},
    galar: {limit:89, offset:809},
    paldea: {limit:120, offset:905},

}

export interface SimplePoke{
    name:string,
    url:string,
    id:number,
    image:string,    
}

export interface PokeDetail{
    id:number,
    name:string,
    types:string[],
    stats:{name:string; value:number}[],
    image:string
}

function getIdFromUrl(url:string):number{
    const parts=url.split('/');
    return parseInt(parts[parts.length-2]);

}

export async function getPokeList(region:keyof typeof REGIONS):Promise<SimplePoke[]> {
    const {limit, offset}=REGIONS[region];
    const res= await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
    const data=await res.json();

    return data.results.map((p:any)=>{
        const id=getIdFromUrl(p.url);
        return{
            name:p.name,
            url:p.url,
            id,
            image:`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
        };
    });
    
}
export async function getPokeDetail(id:string):Promise<PokeDetail> {
    console.log(id);
    const res= await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data= await res.json();
    
    return{
        id:data.id,
        name:data.name,
        types: data.types.map((t:any)=> t.type.name),
        stats:data.stats.map((s:any)=>({name:s.stat.name, value:s.base_stat})),
        image: data.sprites.other['official-artwork'].front_default,
    };
}