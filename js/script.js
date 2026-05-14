window.onload = function(){
    alert("Welcome to FreshBite Restaurant!");
}

function changeText(){
    document.getElementById("changingText").innerHTML = "Enjoy our special meals and offers!";
}

function darkMode(){
    document.body.classList.toggle("dark-mode");
}

function showMessage(){
    console.log("Button clicked!");
    confirm("Do you want to learn more about our restaurant?");
    alert("Thanks for visiting our About Page!");
}

function submitForm(){
    console.log("Form submitted!");
    confirm("Are you sure you want to submit the form?");
    alert("Your message has been submitted!");
}
