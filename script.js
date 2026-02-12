// Dark mode
const toggle=document.getElementById("darkToggle");
toggle.onclick=()=>{
 document.body.classList.toggle("dark");
 localStorage.setItem("dark",document.body.classList.contains("dark"));
};
if(localStorage.getItem("dark")==="true"){document.body.classList.add("dark");}

// Editable schedule
const schedule=document.getElementById("schedule");
schedule.innerHTML=localStorage.getItem("schedule")||schedule.innerHTML;
function saveSchedule(){
 localStorage.setItem("schedule",schedule.innerHTML);
 alert("Schedule saved");
}

// Progress bars
function saveProgress(){
 const cert=document.getElementById("certInput").value;
 const income=document.getElementById("incomeInput").value;
 localStorage.setItem("cert",cert);
 localStorage.setItem("income",income);
 render();
}

function render(){
 const cert=localStorage.getItem("cert")||0;
 const income=localStorage.getItem("income")||0;
 document.getElementById("certBar").style.width=(cert/22*100)+"%";
 document.getElementById("incomeBar").style.width=(income/500*100)+"%";
 document.getElementById("certInput").value=cert;
 document.getElementById("incomeInput").value=income;
}
render();
