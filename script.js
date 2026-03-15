const text = "I'm Aish — Mastering Frontend Development";
let index = 0;

function typeEffect(){

    if(index < text.length){
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect,60);
    }

}

typeEffect();


function showMessage(){
alert("Welcome to my journey of becoming a powerful frontend developer.");
}
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
const reviews = document.getElementById("reviews");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let message = document.getElementById("message").value;

successMessage.innerText = "Your review submitted successfully!";
successMessage.style.color = "#38bdf8";

let reviewBox = document.createElement("div");
reviewBox.classList.add("review-box");

reviewBox.innerHTML = "<strong>" + name + "</strong><p>" + message + "</p>";

reviews.appendChild(reviewBox);

form.reset();

});