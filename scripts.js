let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
let passwordLength = 15;
let box1 = document.getElementById("box1");
let box2 = document.getElementById("box2");

function generatePassword() {
    let password = "";
    for(let i = 0; i<passwordLength;i++){
        let randomPass= Math.floor(Math.random()*characters.length);
        password += characters[randomPass];}
        return password;
 }

function displayPassword() {
    box1.textContent = generatePassword();
    box2.textContent = generatePassword();
}
document.getElementById("green-btn").addEventListener("click", function(){


displayPassword();


})