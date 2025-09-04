document.getElementById("first").style.color = "Red";
document.getElementById("first").style.backgroundColor = "Yellow";

document.getElementById("second").className = "myclass";

console.log(document.getElementById("second").className);

console.log(document.querySelector("ul").childNodes.length);

document.querySelector("ul").firstChild.textContent = "First Child Changed";
document.querySelector("ul").lastChild.textContent = "Last Child Changed";

document.querySelector("ul").childNodes[3].style.backgroundColor = "Green";


document.querySelector("ul").childNodes[3].previousSibling.textContent = "Previous Sibling";
document.querySelector("ul").childNodes[3].nextSibling.textContent = "Next Sibling";

document.querySelector("ul").parentNode.style.backgroundColor = "Red";

console.log(document.getElementById("textinput").value);

document.getElementById("textinput").value = "Hello Again";


console.log(document.getElementById("numbers").options[1]);
console.log(document.getElementById("numbers").options[1].value);

console.log(document.getElementById("numbers").selectedIndex);

document.getElementById("numbers").selectedIndex = 2;