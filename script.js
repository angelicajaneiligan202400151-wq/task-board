let tasks = [];
let deleteIndex = null;

// ADD TASK
function addTask(text){

const task = {
text: text,
completed:false,
paused:false,
timeLeft:60,
intervalId:null
};

tasks.push(task);

startTimer(tasks.length-1);
renderTasks();

}

// TIMER
function startTimer(index){

const task = tasks[index];

task.intervalId = setInterval(()=>{

if(task.paused || task.completed) return;

task.timeLeft--;

if(task.timeLeft <=0){

clearInterval(task.intervalId);
task.completed=true;

showNotification(`Task "${task.text}" expired!`,"warning");

}

renderTasks();

},1000);

}

// HANDLE ADD TASK
function handleAddTask(){

const input=document.getElementById("taskInput");
const btn=document.getElementById("addBtn");

if(!input.value.trim()) return;

btn.disabled=true;

setTimeout(()=>{

addTask(input.value);

input.value="";

btn.disabled=false;

showNotification("Task added! 🎉","success");

},500);

}

// DONE
function markDone(index){

tasks[index].completed=true;

clearInterval(tasks[index].intervalId);

renderTasks();

showNotification("Task completed 🎉","success");

}

// PAUSE
function pauseTask(index){

const task = tasks[index];

task.paused = !task.paused;

showNotification("Task paused ⏸","warning");

renderTasks();

}

// DELETE
function confirmDelete(index){

deleteIndex=index;

document.getElementById("confirmDialog").classList.remove("hidden");

}

document.getElementById("confirmYes").onclick=function(){

tasks.splice(deleteIndex,1);

document.getElementById("confirmDialog").classList.add("hidden");

renderTasks();

showNotification("Task deleted ❌","error");

}

document.getElementById("confirmNo").onclick=function(){

document.getElementById("confirmDialog").classList.add("hidden");

}

// RENDER TASKS
function renderTasks(filtered=null){

const list=document.getElementById("taskList");

list.innerHTML="";

const toRender= filtered || tasks;

toRender.forEach((task,index)=>{

const li=document.createElement("li");

const minutes = Math.floor(task.timeLeft/60).toString().padStart(2,'0');
const seconds = (task.timeLeft%60).toString().padStart(2,'0');

li.innerHTML=`

<div class="task-card">

<div class="task-header">
<strong>${task.text}</strong>
<span class="status">${task.completed ? "Completed" : "Active"}</span>
</div>

<div class="task-time">
Time Left: <span class="timer">${minutes}:${seconds}</span>
</div>

<div class="task-buttons">

<button class="done-btn" onclick="markDone(${index})">Done</button>

<button class="pause-btn" onclick="pauseTask(${index})">Pause</button>

<button class="delete-btn" onclick="confirmDelete(${index})">Delete</button>

</div>

</div>

`;

list.appendChild(li);

});

}

// SEARCH WITH DEBOUNCE
function debounce(func,delay){

let timeout;

return function(...args){

clearTimeout(timeout);

document.getElementById("searchStatus").textContent="Searching...";

timeout=setTimeout(()=>{

func.apply(this,args);

document.getElementById("searchStatus").textContent="";

},delay);

}

}

document.getElementById("search").addEventListener("input",

debounce((e)=>{

const query=e.target.value.toLowerCase();

const filtered=tasks.filter(t=>t.text.toLowerCase().includes(query));

renderTasks(filtered);

},300)

);

// NOTIFICATION
function showNotification(message,type){

const notification=document.createElement("div");

notification.className=`notification ${type}`;

notification.innerText=message;

document.getElementById("notifications").appendChild(notification);

setTimeout(()=>{

notification.remove();

},3000);

}

// REFRESH
function generateRandomTasks(){

return[
{text:"🌸 Sample Task 1",completed:false,paused:false,timeLeft:60},
{text:"✨ Sample Task 2",completed:false,paused:false,timeLeft:60},
{text:"🌟 Sample Task 3",completed:false,paused:false,timeLeft:60}
];

}

function refreshTasks(){

showLoadingOverlay();

setTimeout(()=>{

tasks=generateRandomTasks();

renderTasks();

tasks.forEach((_,i)=>startTimer(i));

hideLoadingOverlay();

showNotification("Tasks refreshed 💖","success");

},1500);

}

// LOADING
function showLoadingOverlay(){

document.getElementById("loadingOverlay").classList.remove("hidden");

}

function hideLoadingOverlay(){

document.getElementById("loadingOverlay").classList.add("hidden");

}
