function eventHandlerInlineDemo(){
    alert("Inline Event Handler");
}

function eventHandlerPropDemo(){
    alert("Event Handler Property");
}

function eventHandlerPropDemo2(){
    alert("Event Handler Property 2");
}


function eventListenerDemo(){
    alert("Event Listener");
}

function eventListenerDemo2(){
    alert("Event Listener 2");
}
document.getElementById("propdemo").onclick = eventHandlerPropDemo



document.getElementById("propdemo").onclick = eventHandlerPropDemo2;

document.getElementById("listenerdemo").addEventListener('click', eventListenerDemo);

document.getElementById("listenerdemo").addEventListener('click', eventListenerDemo2);

function parentEventHandler(){
    alert("Parent Event Handler");
}

function childEventHandler(e){
    alert("Child Event Handler");
    e.stopPropagation();
}

document.getElementById("parent").addEventListener('click', parentEventHandler);

document.getElementById("child").addEventListener('click', childEventHandler);

function amazonLink(e) {
    alert("You shall not go");
    alert(e.cancelable);
    e.preventDefault();
}

document.getElementById("amazon").addEventListener('click', amazonLink);