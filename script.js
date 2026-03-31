const button=document.querySelector(".btn");
const dateE1=document.querySelector(".date");
const currentdate=new Date("jan 1, 2025 00:00:00").getYear();
console.log(currentdate);
const footer=document.querySelector(".footer");
button.addEventListener("click",()=>{
    console.log(currentdate);
const mydateofbirth=new Date(dateE1.value).getYear();
const date=currentdate-mydateofbirth;
footer.classList.remove("hidden");
footer.textContent=`You Age Is ${date} Year old`;
})