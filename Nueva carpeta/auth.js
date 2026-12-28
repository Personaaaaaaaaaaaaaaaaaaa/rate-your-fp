const userMenu = document.querySelector("#user-menu");

function updateUserMenu(user) {
    userMenu.innerHTML = "";


    if (user) {
const username = user.user_metadata.display_name;
const usernameElement = document.createElement("span");
usernameElement.classList.add("username");
usernameElement.textContent = username;
userMenu.appendChild(usernameElement);
const logoutButton = document.createElement("button");

logoutButton.classList.add("logoutbutton")
logoutButton.textContent = "Log Out";

userMenu.appendChild(logoutButton);

logoutButton.addEventListener("click", async function() {

    const { error } = await supabaseClient.auth.signOut();



    if (error) {

        console.error(error.message);
        return;
    }








});
}

    else {
        userMenu.innerHTML = `
<a href="signup.html">Sign Up</a>
<a href="login.html">Log In</a> `
    }



}
supabaseClient.auth.getSession().then(({data}) => {
supabaseClient.auth.onAuthStateChange((event, session) => {
    updateUserMenu(data.session?.user);
});
});
