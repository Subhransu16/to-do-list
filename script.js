const form = document.getElementById("todoForm");
const input = document.getElementById("taskInput");
const  taskList= document.getElementById("taskList");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
const task = input.value.trim();

if(task !== ""){
  const li = document.createElement("li");
  li.textContent = task;
  li.addEventListener("click", ()=>{
    li.classList.toggle("done");
  });
 
  const delBtn = document.createElement("button");
  delBtn.textContent="X";
  delBtn.className = "deleteBtn";
  delBtn.addEventListener("click",(e)=>{
    e.stopPropagation();
    li.remove();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);

  input.value="";


}

});
