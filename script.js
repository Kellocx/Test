document.addEventListener('DOMContentLoaded', () => {

const API_URL = 'http://localhost:3000/todos';

const tasklist = document.getElementById('task-list');
const newTaskInput = document.getElementById('new-task');
const addTaskBtn = document.getElementById('add-task');


//Funzione di fetch(dati)
function fetchTasks(){
    fetch(API_URL)
    .then(res => res.json())
    .then(data => {
        tasklist.innerHTML = "";
        data.forEach(task=> {
            const li = document.createElement('li');

            const span = document.createElement('span');
            span.textContent = task.title;
            if (task.completed) span.classList.add('done');
            const toggleBtn = document.createElement('button');
            toggleBtn.textContent = 'Done';
            toggleBtn.classList.add('toggle');
            toggleBtn.onclick = () => toggleComplete(task);
         


            const editBtn = document.createElement('button');
            editBtn.classList.add('edit');
            editBtn.textContent = 'Edit';
            editBtn.onclick = () => editTask(task);

            const deleteBtn = document.createElement('button');
            deleteBtn.classList.add('delete');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteTask(task.id);

            const btnGroup = document.createElement('div');
            btnGroup.append( editBtn, deleteBtn, toggleBtn);

            li.append(span, btnGroup);
            tasklist.appendChild(li);
            
        });


        console.log(data);

    })
}





//Funzione di create
addTaskBtn.addEventListener('click', () => {
    const title = newTaskInput.value.trim();
    if(title) {
        fetch(API_URL, {
            method: 'POST', // Metodo per creare risorsa
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({title})
        }).then(() => {
            newTaskInput.value = '';
            fetchTasks();
        });
    }

});

//Funzione di update
function editTask (task){
    const nuovoTitolo = prompt('Modifica il Task: ', task.title);
    if(nuovoTitolo !== null && nuovoTitolo.trim() !== ''){
        fetch(`${API_URL}/${task.id}`,{
            method: 'PUT', // Metodo per creare risorsa
            headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({...task, title: nuovoTitolo.trim() })


       }).then(fetchTasks); //ricarica i task

    }
   
}



//Funzione di delete

function deleteTask(id){
   fetch(`${API_URL}/${id}`, {

    method: 'DELETE',

}).then(fetchTasks);



}
//Funzione di cambio stato completato
function toggleComplete(task){
     fetch(`${API_URL}/${task.id}`, {
            method: 'PUT', // Metodo per creare risorsa
            headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({...task, completed: !task.completed }) // creo il task


       }).then(fetchTasks); //ricarica i task
}

fetchTasks();



});