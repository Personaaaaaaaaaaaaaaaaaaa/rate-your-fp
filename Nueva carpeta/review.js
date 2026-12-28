const reviewForm = document.querySelector("#album-review");

reviewForm.addEventListener("submit", async function(event) {
    event.preventDefault();


const rating = document.querySelector("#rating").value;
const reviewTitle = document.querySelector("#review-title").value;
const content = document.querySelector("#review").value;

const params =new URLSearchParams(window.location.search);
const albumId = params.get("id");
const { data, error } = await supabaseClient.auth.getUser();


if (error || !data.user) {

alert("You Must Log-in To Review This Album");
return;
}

const user = data.user;





const { error: insertError } = await supabaseClient
.from("reviews")
.insert({
    album_id: albumId,
    user_id: user.id,
    rating: Number(rating),
    title: reviewTitle.trim() || null,
    content: content.trim() || null
});


if (insertError) {
    console.error(insertError.message);
    alert("Error Submitting Review");
    return;
}

alert("Review Submitted")

});
