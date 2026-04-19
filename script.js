const inputDate=document.querySelector(".input");
const calculate=document.querySelector("#get");
calculate.addEventListener("click",()=>{
    if(inputDate.value===""){
        alert("please enter your date of birth !");
    }
})
