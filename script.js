function randomnumbergenerate(min,max){
    return min+Math.floor(Math.random()*(max-min+1));
  }
  const code=document.getElementById("colour-code");
  const adding =document.getElementById("adding");
  const count=document.getElementById("count");
  
  let counting=0;
  
  function findcolourcode(){
      const red=randomnumbergenerate(0,255);
      const green=randomnumbergenerate(0,255);
      const blue=randomnumbergenerate(0,255);
      return `rgb(${red}, ${green}, ${blue})`;
  }
  function startgame(){
      counting=Number(window.localStorage.getItem("score"))||0;
      count.innerText=counting;
  
      adding.innerHTML = "";
      const generated=findcolourcode();
      code.innerText=generated;
      let indx=randomnumbergenerate(0,5);
      for(let i=0;i<6;i++){
          const div=document.createElement("div");
          div.addEventListener("click",(el)=>{
             if(el.target.style.backgroundColor==generated){
               counting++;
             }else{
              counting=0;
             }
             count.innerText=counting;
             localStorage.setItem("score",counting);
              startgame();
             
          })
          div.style.width = "100px";
          div.style.height = "100px";
          const c=findcolourcode();;
          div.style.backgroundColor=i==indx?generated:c;
          adding.appendChild(div);  
      }
  
  }
  
  
  window.onload=(()=>startgame());