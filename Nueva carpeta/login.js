const loginForm = document.querySelector ("#login-form")

loginForm.addEventListener ("submit", async function (event) {

event.preventDefault();

console.log("Form submitted");

const email = document.querySelector ("#email").value
const password = document.querySelector ("#password").value
console.log ("Email:", email);
const { data, error } = await supabaseClient.auth.signInWithPassword({
    email: email,
    password: password
});

if (error) {
    console.error(error.message);
    return;
}
alert("Login Succesful");
});