
document.getElementById("form").addEventListener("submit",(e)=>{
    e.preventDefault();


    let number=Number(document.getElementById("number").value)

    let result=document.getElementById("result")
    let result2=document.getElementById("result2")

     if(number % 2 == 0){
        result.textContent="the number is even"
    }else{
        result.textContent="the number is odd"
    }


    if(number > 0){
        result2.textContent="the number is positive"
    }else if(number < 0){
        result2.textContent="the number is negetive"
    }else{
        result2.textContent="the number is zero"
    }

   

})