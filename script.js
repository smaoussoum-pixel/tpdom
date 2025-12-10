const inputtache = document.getElementById('inputtache');
const boutonADD = document.getElementById('buttonAjouter');
const listetache = document.getElementById('listetaches');

boutonADD.addEventListener('click',handleClick);
function handleClick(){
    if (inputtache.value===""){
        alert("Entrer tache");
    }else{
     const newTask=document.createElement("li");
     newTask.textContent=inputtache.value;
     inputtache.value="";
     listetache.appendChild(newTask);
     const btndelete=document.createElement("button");
    newTask.appendChild(btndelete);
    btndelete.addEventListener("click",()=>{
        listetache.removeChild(newTask);
    }); 
    }
}
        