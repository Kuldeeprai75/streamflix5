const TMDB_KEY="7bffed716d50c95ed1c4790cfab4866a";
const IMG="https://image.tmdb.org/t/p/w300";

const p=new URLSearchParams(location.search);
const type=p.get("type");
const id=p.get("id");

const frame=document.getElementById("frame");
const info=document.getElementById("info");
const sources=document.getElementById("sources");
const downloads=document.getElementById("downloads");

const EMBEDS=[
 {name:"Source 1",url:id=>`https://vidsrc.to/embed/movie/${id}`},
 {name:"Source 2",url:id=>`https://vidsrc.me/embed/movie/${id}`}
];

load();

async function load(){
 const r=await fetch(`https://api.themoviedb.org/3/${type}/${id}?api_key=${TMDB_KEY}`);
 const d=await r.json();

 document.title=(d.title||d.name)+" | KLD";

 info.innerHTML=`
  <img src="${IMG+d.poster_path}">
  <div>
    <h2>${d.title||d.name}</h2>
    <p>${d.overview}</p>
    <p>⭐ ${d.vote_average}</p>
  </div>`;

 EMBEDS.forEach((s,i)=>{
  const b=document.createElement("button");
  b.innerText=s.name;
  b.onclick=()=>frame.src=s.url(id);
  sources.appendChild(b);
 });

 frame.src=EMBEDS[0].url(id);

 downloads.innerHTML=`
  <a target="_blank" href="https://kld.kuldeeprai75220.workers.dev/${type}/${id}">
   Download
  </a>`;
}
