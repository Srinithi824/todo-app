function addTodo(){
    const input = document.getElementById("todoInput");
    const todoText =input.value.trim();

    if (todoText === ""){
        alert ("Enter the task");
        return;

    }
    const li = document.createElement("li");
    li.innerHTML=`<span onclick="toggleDone(this)"> ${todoText}</span>
    <span class="delete-btn" onclick="deleteTodo(this)">&#10060;</span>`;
    document.getElementById("todoList").appendChild(li);
    input.value ="";
}
function deleteTodo(element){
    element.parentElement.remove();
}
function toggleDone(element){
    element.parentElement.classList.toggle("completed");
}