const inputDate=document.querySelector(".input");
const calculate=document.querySelector("#get");
calculate.addEventListener("click",()=>{
    const dob=new Date(inputDate.value);
    console.dir(dob);
    if(inputDate.value===""){
        alert("please enter your date of birth !");
    }
    else{
        
    }
})
