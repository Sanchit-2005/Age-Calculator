const inputDate = document.querySelector(".input");
const calculate = document.querySelector("#get");
calculate.addEventListener("click", () => {
  const dob = new Date(inputDate.value);
  const today = new Date();
   //1 means birth date
    //2 means today date
   const y1 = dob.getFullYear();
    const m1 = dob.getMonth();
    const d1 = dob.getDate();
    const y2 = today.getFullYear();
    const m2 = today.getMonth();
    const d2 = today.getDate();
  console.dir(dob);
  if (inputDate.value === "") {
    alert("please enter your date of birth !");
  } else {
       
    let y3=y2-y1;
    let m3;
    if(m2>=m1){
        m3=m2-m1;
    }
    else{
         y3--;
        m3=12+m2-m1;
    }

    let d3;
    if(d2>=d1){
       
        d3=d2-d1;
    }
    else{
        m3--;
        let days=getdaysInMonth(y1,m1);
        d3=days+d2-d1;
    }

    let result=document.querySelector("h2");
     result.innerHTML=`You are ${d3} days , ${m3} months and ${y3} years old  🎉 `
    }
});

getdaysInMonth=(year,month)=>{
    return new Date(year,month,0).getDate();
}
