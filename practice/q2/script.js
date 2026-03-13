document.getElementById("form").addEventListener("submit",(e)=>{
  e.preventDefault();
  
  let temp=Number(document.getElementById("temp").value)
  
  let cTOf=document.getElementById("op1")
  let fTOc=document.getElementById("op2")
  
  let result=document.getElementById("result")
  
  let celsius;
  let fahreinhet;
  
  if(fTOc){
    celsius = temp *  (9 / 5) +32;
    result.textContent="celsius ="+ celsius;
  }
  
  else if(cTOf){
    fahreinhet = temp * (5 /9 ) -32;
    result.textContent="fahreinhet ="+ fahreinhet;
  }
       
})  
