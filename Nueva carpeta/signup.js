const signupForm = document.querySelector ("#signup-form")

signupForm.addEventListener ("submit", async function (event) {

event.preventDefault();

console.log("Form submitted");

const username = document.querySelector ("#username").value
const email = document.querySelector ("#email").value
const password = document.querySelector ("#password").value


const { data, error } = await supabaseClient.auth.signUp({
    
    email: email,
    password: password,

    options: {
        data: {
            display_name: username
        }
    }
});

if (error) {
    console.error(error.message);
    return;
}
console.log(data.user.user_metadata)
alert("Account Created");

});