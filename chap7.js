document.getElementById("first");

var firstDiv = document.getElementById("first"); 
firstDiv.textContent = "I've changed";

firstDiv.textContent = "<em>I've changed</em>";


firstDiv.innerHTML = "<em>I've changed</em>";


var myclassDiv = document.getElementsByClassName("myclass");
myclassDiv[0].textContent = "MyClass 1";
myclassDiv[1].textContent = "MyClass 2";


document.getElementsByTagName("div")[0].textContent = "Tag Name 1";
document.getElementsByTagName("div")[1].textContent = "Tag Name 2";
document.getElementsByTagName("div")[2].textContent = "Tag Name 3";

document.querySelector(".myclass").textContent = "Query Selector CN";


document.querySelectorAll(".myclass")[0].textContent = "Query Selector All CN 1";
document.querySelectorAll(".myclass")[1].textContent = "Query Selector All CN 2";


document.querySelector("#first").textContent = "Query Selector ID";


document.querySelectorAll("#first")[0].textContent = "Query Selector All ID";
