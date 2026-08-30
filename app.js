const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

let soundEnabled = true;
let audioCtx;

function clickSound(freq = 440) {
  if (!soundEnabled) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.value = freq;
    osc.type = "sine";
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.13);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + 0.14);
  } catch (_) {}
}

const stories = ["You", "Luna", "Nova", "Alex", "Mia", "Zero", "Kai", "Raven"];
$("#stories").innerHTML = stories.map((name,i) => `
  <div class="story"><div class="story-pic"><div class="inner">${i===0?"+":name[0]}</div></div>${i===0?"Add Story":name}</div>
`).join("");

const posts = [
  {name:"Black 1 Official", time:"2h ago", text:"The all-in-one platform. Redefined. Everything you love. In one place. Welcome to Black 1.", likes:1284, comments:249},
  {name:"Nova Ray", time:"5h ago", text:"The future of digital spaces should feel connected, not fragmented. ✦", likes:742, comments:91}
];

function renderFeed() {
  $("#feed").innerHTML = posts.map((p,i) => `
    <article class="feed-card glass">
      <div class="post-head"><div class="avatar">${p.name.split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
        <div class="post-meta"><b>${p.name}</b><small>✦ ${p.time}</small></div><button class="more text-btn">•••</button></div>
      <p class="post-text">${p.text}</p>
      ${i===0?'<div class="post-art"></div>':''}
      <div class="post-actions"><button class="like" data-i="${i}">♡ ${p.likes}</button><button>◌ ${p.comments}</button><button>↗ Share</button><button>⌑ Save</button></div>
    </article>
  `).join("");
  $$(".like").forEach(b => b.onclick = () => {
    const p = posts[+b.dataset.i]; p.likes++; clickSound(520); renderFeed();
  });
}
renderFeed();

const chats = [
 ["Emma Johnson","Typing...","12:40"],["Game Squad","Let's play tonight!","Now"],
 ["Alex Parker","See you soon","12:30"],["Black 1 Support","How can we help?","12:20"],
 ["Liam Smith","Thanks!","12:10"],["Olivia Davis","Photo","12:05"],["Noah Brown","Perfect!","11:50"]
];
$("#chatList").innerHTML = chats.map((c,i)=>`
 <div class="chat"><div class="avatar">${c[0].split(" ").map(x=>x[0]).join("").slice(0,2)}</div>
 <div class="chat-body"><b>${c[0]}</b><p>${c[1]}</p></div><time>${c[2]}</time></div>`).join("");

function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"), 2200);
}

function openSection(section) {
  clickSound(480);
  $$(".nav").forEach(x=>x.classList.toggle("active", x.dataset.section===section));
  const names = {home:"Home",discover:"Discover",shorts:"Shorts",video:"Video Hub",messages:"Messages",music:"Music Hub",games:"Game Hub",market:"Marketplace",media:"Media",profile:"Profile",notifications:"Notifications",settings:"Settings"};
  if(section==="home") { toast("Welcome home."); return; }
  $("#modalContent").innerHTML = `<div style="padding:18px 4px"><div class="mini-label">BLACK 1 MODULE</div><h1 style="font-size:38px;margin:10px 0">${names[section]}</h1><p class="muted">This module is now connected to the Black 1 interface. The next development phase will add its full backend, data models and realtime features.</p><div style="height:120px;border-radius:18px;background:radial-gradient(circle at 70% 20%,#6548ee,transparent 20%),linear-gradient(135deg,#111a38,#130b27);margin-top:20px"></div></div>`;
  $("#modal").classList.remove("hidden");
}
$$("[data-section]").forEach(b=>b.addEventListener("click",()=>openSection(b.dataset.section)));
$("#closeModal").onclick=()=>$("#modal").classList.add("hidden");
$("#modal").onclick=(e)=>{if(e.target===$("#modal"))$("#modal").classList.add("hidden")};

$("#enterBtn").onclick=()=>{
  clickSound(660);
  $("#intro").style.opacity="0";
  $("#intro").style.transform="scale(1.04)";
  $("#intro").style.transition=".8s ease";
  setTimeout(()=>{$("#intro").classList.add("hidden");$("#app").classList.remove("hidden");toast("Welcome to Black 1 ✦");},650);
};

$("#soundToggle").onclick=()=>{
  soundEnabled=!soundEnabled;
  $("#soundToggle").innerHTML = soundEnabled ? "🔊 <span>Sound</span> <b>On</b>" : "🔇 <span>Sound</span> <b>Off</b>";
  if(soundEnabled) clickSound(550);
};

$("#publishPost").onclick=()=>{
  const input=$("#postInput");
  const text=input.value.trim();
  if(!text) return toast("Write something first.");
  posts.unshift({name:"John Black",time:"now",text,likes:0,comments:0});
  input.value=""; renderFeed(); clickSound(610); toast("Post published ✦");
};

$("#searchInput").addEventListener("input",e=>{
  const q=e.target.value.toLowerCase();
  $$(".feed-card").forEach(card=>card.style.display=card.innerText.toLowerCase().includes(q)?"block":"none");
});

$("#chips").onclick=(e)=>{
  if(!e.target.classList.contains("chip")) return;
  $$(".chip").forEach(x=>x.classList.remove("active")); e.target.classList.add("active"); clickSound(500);
  toast(`${e.target.textContent} filter selected`);
};

document.addEventListener("click",e=>{
  if(e.target.closest("button") && !e.target.closest("#soundToggle")) clickSound();
});

document.addEventListener("mousemove",e=>{
  const g=$(".cursor-glow"); g.style.left=e.clientX+"px"; g.style.top=e.clientY+"px";
});
