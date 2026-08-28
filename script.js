const audio=document.querySelector('#audio');
const cards=document.querySelectorAll('.show-card');
const searchInput=document.querySelector('#search-input');
const emptyState=document.querySelector('#emptyState');
const resultCount=document.querySelector('#resultCount');
const playerTitle=document.querySelector('#player-title');
const playerSubtitle=document.querySelector('#player-subtitle');
const mainPlay=document.querySelector('#main-play');
const seekBar=document.querySelector('#seek-bar');
const currentTime=document.querySelector('#current-time');
const duration=document.querySelector('#duration');
const volume=document.querySelector('#volume');
let currentCard=null;
const audioUrl='https://www.dropbox.com/scl/fi/rs9dnnapnwfrz3ypqcspl/NTS-Latest-Solid-State-Survivor-Angelin-Heavy-Syrup-Special-220726.mp3?rlkey=imwfgzb1xt3thwi9bua9snqbq&st=xbg7jkvz&dl=0';
function formatTime(seconds){if(!Number.isFinite(seconds))return '0:00';return `${Math.floor(seconds/60)}:${Math.floor(seconds%60).toString().padStart(2,'0')}`}
function setCardState(card,playing){card.classList.toggle('active',playing);card.classList.toggle('playing',playing)}
function playCard(card){if(currentCard===card){audio.paused?audio.play():audio.pause();return}if(currentCard)setCardState(currentCard,false);currentCard=card;playerTitle.textContent='Solid State Survivor';playerSubtitle.textContent='Angelin Heavy Syrup Special · 22.07.2026';audio.src=audioUrl.replace('dl=0','raw=1');audio.play().catch(()=>{playerSubtitle.textContent='Нажмите Play для запуска'})}
function updatePlayButton(playing){mainPlay.textContent=playing?'Ⅱ':'▶';if(currentCard)setCardState(currentCard,playing)}
cards.forEach(card=>card.querySelector('.play-btn').addEventListener('click',()=>playCard(card)));
mainPlay.addEventListener('click',()=>{if(!currentCard)playCard(cards[0]);else audio.paused?audio.play():audio.pause()});
audio.addEventListener('play',()=>updatePlayButton(true));audio.addEventListener('pause',()=>updatePlayButton(false));audio.addEventListener('loadedmetadata',()=>{seekBar.max=audio.duration;duration.textContent=formatTime(audio.duration)});audio.addEventListener('timeupdate',()=>{seekBar.value=audio.currentTime;currentTime.textContent=formatTime(audio.currentTime)});audio.addEventListener('ended',()=>{updatePlayButton(false);currentCard=null});seekBar.addEventListener('input',()=>audio.currentTime=seekBar.value);volume.addEventListener('input',()=>audio.volume=volume.value);audio.volume=volume.value;
searchInput.addEventListener('input',()=>{const query=searchInput.value.trim().toLowerCase();let visible=0;cards.forEach(card=>{const matches=card.dataset.search.includes(query);card.hidden=!matches;if(matches)visible++});emptyState.hidden=visible>0;resultCount.textContent=`${visible.toString().padStart(2,'0')} релиз${visible===1?'':'а'}`});
document.querySelectorAll('.filter').forEach(filter=>filter.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(item=>item.classList.remove('active'));filter.classList.add('active');searchInput.value=filter.textContent==='Все'?'':filter.textContent;searchInput.dispatchEvent(new Event('input'))}));
document.addEventListener('keydown',event=>{if(event.key==='/'&&document.activeElement!==searchInput){event.preventDefault();searchInput.focus()}});