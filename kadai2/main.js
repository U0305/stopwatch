let hajimeJikan = performance.now();

let timerid = null;

let goukeiMs = 0;


const elJi = 
document.querySelector('[data-ji]');
   

const elFun = 
document.querySelector('[data-fun]');
 

const elByou =
 document.querySelector('[data-byou]');


const elByou10 = 
document.querySelector('[data-byou10bunno1]');



function setShisu(ji, fun, byou, byou10) {
 elJi.textContent = ji;                 
  elFun.textContent = fun;               
  elByou.textContent = byou;              
  elByou10.textContent = byou10;          
}


function bunkai(ms) {
  const zenByou = Math.floor(ms / 1000);
  const ji = Math.floor(zenByou / 3600);
  const fun = 
  Math.floor((zenByou % 3600) / 60);
  const byou = zenByou % 60;
  const byou10 = 
  Math.floor((ms % 1000) / 100);
  return { ji, fun, byou, byou10 };
}


setShisu(0,0,0,0);

/*let timerid =
setInterval(() => 
{ const t = bunkai(goukeiMs + 
 (performance.now() -hajimeJikan)); 
 setShisu(t.ji, t.fun, 
t.byou, t.byou10); }, 100);*/

///clearInterval(timerid);

const btnTomaru = 
document.getElementById('tomaru');

btnTomaru.addEventListener
('click', () => {
  if (!timerid) return;
  goukeiMs += performance.now() -
   hajimeJikan;
  clearInterval(timerid);
  timerid = null;
  setBtn(false); 
});

const btnHajimeru = 
document.getElementById('hajimeru');

btnHajimeru.addEventListener
('click', () => {
    if (timerid) return;
    hajimeJikan = performance.now();
    timerid = setInterval(() => {
  const t = bunkai(goukeiMs + 
    (performance.now() - hajimeJikan));
  setShisu(t.ji, t.fun, t.byou,
     t.byou10);}, 100);

     setBtn(true); 

});

const btnRisetto =
 document.getElementById('risetto');

 btnRisetto.addEventListener
 ('click', () => {
    goukeiMs = 0;
    setShisu(0,0,0,0);
    clearInterval(timerid);
    timerid = null;
    setBtn(false);
 });

function setBtn(running){
  btnHajimeru.disabled = running;     
  btnTomaru.disabled   = !running;    
  
  const totalMs = running
    ? goukeiMs + (performance.now() - hajimeJikan)
    : goukeiMs;
  btnRisetto.disabled = (totalMs === 0);
}

setBtn(false); 


