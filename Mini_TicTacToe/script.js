const B=document.getElementById('board'),S=document.getElementById('status'),M=document.getElementById('mode');let a=Array(9).fill(''),t='X';const w=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function d(){B.innerHTML='';a.forEach((v,i)=>{let e=document.createElement('div');e.className='c';e.textContent=v;e.onclick=()=>mv(i);B.append(e)});S.textContent=`Turn: ${t}`;}
function win(x){return w.some(k=>k.every(i=>a[i]==x))}
function mv(i){if(a[i])return;a[i]=t;if(win(t)){d();S.textContent=t+' Wins!';return;}if(a.every(Boolean)){d();S.textContent='Draw';return;}t=t=='X'?'O':'X';d();if(M.selectedIndex==0&&t=='O')setTimeout(ai,250)}
function ai(){let m=a.map((v,i)=>v?'':i).filter(x=>x!=='');if(!m.length)return;mv(m[Math.floor(Math.random()*m.length)])}function goHome() {
    window.location.href = "../index.html";
}
document.getElementById('reset').onclick=()=>{a=Array(9).fill('');t='X';d()};M.onchange=()=>document.getElementById('reset').click();d();