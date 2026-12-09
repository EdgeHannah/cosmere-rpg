import { useMemo, useState } from 'react';
import { districts, places, type Place, type PlaceCategory } from './content';
type Props={onClose:()=>void;onTravel:(place:Place)=>void};
const categories:('All'|PlaceCategory)[]=['All','Tavern','Inn','Market','Workshop','Ministry','Hideout','Service'];
export default function AtlasPanel({onClose,onTravel}:Props){
 const [district,setDistrict]=useState('All');const [category,setCategory]=useState<'All'|PlaceCategory>('All');const [query,setQuery]=useState('');const [selected,setSelected]=useState<Place|null>(null);
 const filtered=useMemo(()=>places.filter(p=>(district==='All'||p.district===district)&&(category==='All'||p.category===category)&&(!query||[p.name,p.description,p.owner,p.rumor].join(' ').toLowerCase().includes(query.toLowerCase()))),[district,category,query]);
 return <aside className="atlas-panel"><header><div><small>LUTHADEL · CITY DIRECTORY</small><h2>Places Worth Knowing</h2><p>{places.length} establishments across the city</p></div><button className="atlas-close" onClick={onClose}>×</button></header>
 <input className="atlas-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search places, owners, rumors…"/>
 <div className="atlas-filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 <div className="atlas-districts"><button className={district==='All'?'active':''} onClick={()=>setDistrict('All')}>All districts</button>{districts.map(d=><button key={d} className={district===d?'active':''} onClick={()=>setDistrict(d)}>{d}</button>)}</div>
 <div className="atlas-body"><div className="atlas-list">{filtered.map(p=><button key={p.id} className={selected?.id===p.id?'place-row selected':'place-row'} onClick={()=>setSelected(p)}><span className="place-type">{p.category}</span><b>{p.name}</b><small>{p.district} · {p.owner}</small></button>)}{filtered.length===0&&<p className="empty">No places match that search.</p>}</div>
 {selected&&<article className="place-detail"><small>{selected.category.toUpperCase()} · {selected.district.toUpperCase()}</small><h3>{selected.name}</h3><p>{selected.description}</p><div><b>Proprietor</b><span>{selected.owner}</span></div><div><b>Hours</b><span>{selected.hours}</span></div><blockquote>“{selected.rumor}”</blockquote><button className="travel-button" onClick={()=>onTravel(selected)}>Set as destination</button></article>}</div>
 <footer><span>Rumors are leads, not guarantees.</span><span>Original game locations</span></footer></aside>;
}
