const text = "Salut, je m'appelle Mathieu DS";

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,70);

}

}

typing();

function toggleSkill(element){

let content = element.nextElementSibling;

let arrow = element.querySelector(".arrow");

if(content.style.maxHeight){

content.style.maxHeight = null;

arrow.innerHTML = "→";

}else{

content.style.maxHeight = content.scrollHeight + "px";

arrow.innerHTML = "←";

}

}