const TMDB_KEY="7bffed716d50c95ed1c4790cfab4866a";
const IMG="https://image.tmdb.org/t/p/w300";
const grid=document.getElementById("grid");
const search=document.getElementById("search");

loadHome();

async function loadHome(){
 const r=await fetch(`https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_KEY}&with_original_language=hi&sort_by=popularity.desc`);
 const d=await r.json();
 render(d.results);
}

search.onkeydown=async e=>{
 if(e.key!=="Enter")return;
 const q=search.value.trim();
 if(!q)return;
 const r=await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${TMDB_KEY}&query=${q}`);
 const d=await r.json();
 render(d.results);
};

function render(list){
 grid.innerHTML="";
 list.forEach(m=>{
  if(!m.poster_path)return;
  const div=document.createElement("div");
  div.className="card";
  div.innerHTML=`<img src="${IMG+m.poster_path}">`;
  div.onclick=()=>location.href=`player.html?type=${m.media_type||"movie"}&id=${m.id}`;
  grid.appendChild(div);
 });
}
