const p=document.querySelector('p');
const btn=document.querySelector('button');


const getcol =() =>{
    const randno=Math.floor(Math.random()*16777215);
    const randcol="#"+randno.toString(16);
    document.body.style.backgroundColor=randcol;
    p.innerHTML=(randcol);
    btn.style.backgroundColor=randcol;
    
    
}
btn.addEventListener("click",getcol)
getcol();
