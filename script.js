const passwordInput = document.getElementById("password");
const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");
const scoreText = document.getElementById("score");
const crackTime = document.getElementById("crackTime");
const shield = document.getElementById("shield");

const toggleBtn = document.getElementById("toggleBtn");
const clearBtn = document.getElementById("clearBtn");

const commonWords = [
"password",
"admin",
"welcome",
"qwerty",
"login",
"india123"
];

passwordInput.addEventListener("input", analyzePassword);

toggleBtn.addEventListener("click", () => {

if(passwordInput.type === "password"){
passwordInput.type = "text";
toggleBtn.textContent = "Hide";
}
else{
passwordInput.type = "password";
toggleBtn.textContent = "Show";
}

});

clearBtn.addEventListener("click", () => {

passwordInput.value = "";
analyzePassword();

});

function analyzePassword(){

const password = passwordInput.value;

let score = 0;

const length = password.length >= 12;
const upper = /[A-Z]/.test(password);
const lower = /[a-z]/.test(password);
const number = /[0-9]/.test(password);
const special = /[^A-Za-z0-9]/.test(password);

if(length) score += 25;
if(upper) score += 15;
if(lower) score += 15;
if(number) score += 20;
if(special) score += 25;

document.getElementById("lengthCheck").innerHTML =
length ? "✅ Length" : "❌ Length";

document.getElementById("upperCheck").innerHTML =
upper ? "✅ Uppercase" : "❌ Uppercase";

document.getElementById("lowerCheck").innerHTML =
lower ? "✅ Lowercase" : "❌ Lowercase";

document.getElementById("numberCheck").innerHTML =
number ? "✅ Number" : "❌ Number";

document.getElementById("specialCheck").innerHTML =
special ? "✅ Special Character" : "❌ Special Character";

const repeated = /(.)\1{2,}/.test(password);

document.getElementById("repeatCheck").innerHTML =
repeated ? "⚠️ Repeated Pattern" : "✅ No Repeated Pattern";

const dictionary = commonWords.some(word =>
password.toLowerCase().includes(word));

document.getElementById("dictionaryCheck").innerHTML =
dictionary ? "⚠️ Dictionary Word Found" : "✅ No Dictionary Word";

let strength = "";
let color = "";
let width = "";

if(score < 20){
strength="Very Weak";
color="red";
width="20%";
}
else if(score < 40){
strength="Weak";
color="orangered";
width="40%";
}
else if(score < 60){
strength="Medium";
color="gold";
width="60%";
}
else if(score < 80){
strength="Strong";
color="limegreen";
width="80%";
}
else{
strength="Very Strong";
color="green";
width="100%";
}

strengthBar.style.width = width;
strengthBar.style.background = color;

shield.style.color = color;

strengthText.innerHTML =
"Strength: " + strength;

scoreText.innerHTML = score;

calculateCrackTime(password);

if(score < 40){
generateSuggestions();
}
else{
document.getElementById("suggestions").innerHTML="";
}

}

function calculateCrackTime(password){

const entropy = password.length * 6;

let seconds = Math.pow(2, entropy) / 1000000000;

let result;

if(seconds < 60)
result = seconds.toFixed(0)+" Seconds";

else if(seconds < 3600)
result = (seconds/60).toFixed(1)+" Minutes";

else if(seconds < 86400)
result = (seconds/3600).toFixed(1)+" Hours";

else if(seconds < 31536000)
result = (seconds/86400).toFixed(1)+" Days";

else if(seconds < 3153600000)
result = (seconds/31536000).toFixed(1)+" Years";

else
result = (seconds/3153600000).toFixed(1)+" Centuries";

crackTime.innerHTML = result;

}

function generateSuggestions(){

const chars =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

let html = "";

for(let i=0;i<3;i++){

let pass="";

for(let j=0;j<14;j++){

pass += chars.charAt(
Math.floor(Math.random()*chars.length)
);

}

html += `
<div class="suggestion-box">
<span>${pass}</span>
<button class="copy-btn"
onclick="copyPassword('${pass}')">
Copy
</button>
</div>
`;

}

document.getElementById("suggestions").innerHTML = html;

}

function copyPassword(password){

navigator.clipboard.writeText(password);

alert("Password Copied!");

}

analyzePassword();