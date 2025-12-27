const usernameInput = document.getElementById('username');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const checklist = document.querySelectorAll('.check-list li');
function checkForm() {
    const user = usernameInput.value.trim();
    const full = fullnameInput.value.trim();
    const email = emailInput.value.trim();
    const pass = passwordInput.value;
    if (pass.length >= 8) {
        checklist[0].style.color = "green";
        checklist[0].innerHTML = "✔ Password Strength: strong";
    } else {
        checklist[0].style.color = "red";
        checklist[0].innerHTML = "✖ Password Strength: weak (min 8 chars)";
    }
    if (/[0-9!@#$%^&*]/.test(pass)) {
        checklist[1].style.color = "green";
    } else {
        checklist[1].style.color = "red";
    }
    if (pass !== "" && !pass.includes(user)) {
        checklist[2].style.color = "green";
    } else {
        checklist[2].style.color = "red";
    }
    const isInfoCorrect = (user === "ahmad" && 
                           full === "mohammadi" && 
                           email === "ahmad@gmail.com" && 
                           pass.length >= 8);

    if (isInfoCorrect) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = "1";
    } else {
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.5";
    }
}
[usernameInput, fullnameInput, emailInput, passwordInput].forEach(el => {
    el.addEventListener('input', checkForm);
});
document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("wow! you created accounts"); 
});