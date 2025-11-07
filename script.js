// --- automatic background audio controller ---
let bgm;

function playMusic(track){
  if(bgm){ bgm.pause(); bgm.currentTime = 0; }
  bgm = new Audio(track);
  bgm.loop = true;
  bgm.volume = 0.45;
  bgm.play().catch(()=>{});
}

window.addEventListener("beforeunload",()=>{
  if(bgm){ bgm.pause(); bgm = null; }
});