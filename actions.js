const theme=document.querySelector('#theme'),menu=document.querySelector('#menu'),nav=document.querySelector('nav');
function appearance(dark){
document.documentElement.classList.toggle('dark',dark);
theme.setAttribute('aria-pressed',dark);
theme.title=dark?'Use light mode':'Use dark mode';
theme.innerHTML=dark?'☀':'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
}
let saved;try{saved=localStorage.getItem('appearance')}catch{}
appearance(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
theme.onclick=()=>{const dark=!document.documentElement.classList.contains('dark');appearance(dark);try{localStorage.setItem('appearance',dark?'dark':'light')}catch{}};
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
