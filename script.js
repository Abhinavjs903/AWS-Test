// BURGER MENU
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
burger.addEventListener('click', () => nav.classList.toggle('nav-active'));

// SMOOTH SCROLL
document.querySelectorAll('.btn, .nav-links a, .join-card').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if(href.startsWith("#")){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) target.scrollIntoView({behavior:'smooth'});
    }
  });
});

// PUZZLE SETUP
const puzzleContainer = document.querySelector('.puzzle-container');
const pieces = Array.from(document.querySelectorAll('.puzzle-piece'));
const positions = [0,1,2,3];
const imgUrl = 'https://i.ibb.co/YTp1fytK/download.png';

// Initialize puzzle pieces
pieces.forEach((piece,i)=>{
  piece.style.backgroundImage = `url(${imgUrl})`;
  const x = (i%2)*-200 + 'px';
  const y = (Math.floor(i/2))*-200 + 'px';
  piece.style.backgroundPosition = `${x} ${y}`;
  piece.dataset.correct = i;
});

// Shuffle pieces
function shuffle(array){
  for(let i=array.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
const shuffled = shuffle([...pieces]);
shuffled.forEach(p=>puzzleContainer.appendChild(p));

// Drag & Drop
let dragged;
pieces.forEach(piece=>{
  piece.addEventListener('dragstart', e=> dragged=e.target);
  piece.addEventListener('dragover', e=> e.preventDefault());
  piece.addEventListener('drop', e=>{
    e.preventDefault();
    if(e.target.classList.contains('puzzle-piece') && e.target !== dragged){
      const temp = document.createElement('div');
      puzzleContainer.replaceChild(temp, e.target);
      puzzleContainer.replaceChild(e.target, dragged);
      puzzleContainer.replaceChild(dragged, temp);
      checkPuzzle();
    }
  });
});

// Check completion
function checkPuzzle(){
  const current = Array.from(puzzleContainer.children);
  let correct = true;
  current.forEach((p,i)=>{ if(p.dataset.correct != i) correct=false; });
  if(correct) setTimeout(()=>alert('🎉 Congratulations! You completed the puzzle!'),100);
}

// FADE IN SECTIONS
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('visible'); }
  });
},{threshold:0.1});
sections.forEach(sec => observer.observe(sec));

// EASTER EGG: CLICK LOGO 3 TIMES
let clickCount = 0;
document.querySelector('.logo img').addEventListener('click', () => {
  clickCount++;
  if(clickCount===3){ alert('🎉 Congrats! You found the hidden coffee! ☕❤️'); clickCount=0; }
});