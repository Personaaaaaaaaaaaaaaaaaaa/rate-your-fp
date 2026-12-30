const params = new URLSearchParams(window.location.search)
const albumId = params.get ("id");


async function loadAlbum() {
const { data, error } = await

supabaseClient
.from("albums")
.select ("*")
.eq("id", albumId);

if (error) {
    console.log(error.message);
    console.log(error.details);
    console.log(error.hint);
    console.log(error.code);
    return;
}

if (data.length === 0) {
    console.log("Album not found");
return;

}




  const albumdetails = document.querySelector("#album-details");

albumdetails.innerHTML =
 `<h2 class="album-title">${data[0].title}</h2>` +
 `<p "album-artist">${data[0].artist}</p>` +
 `<p "album-year">${data[0].year}</p>` +
 `<p id="album-rating"></p> ` +
`<p id="review-count"></p> ` +
`<a id="album-link" target="_blank" rel"noopener noreferrer>Listen to Album</p> `

const albumRating = document.querySelector("#album-rating");
const reviewCount = document.querySelector("#review-count");
const albumLink1 = document.querySelector("#album-link");
const stats = await loadAlbumStats(albumId);

if (data[0].album_link) {
    albumLink1.href = data[0].album_link;} else {
        albumLink1.textContent = "No Album Link Available";
        albumLink1.removeAttribute("target");
    }
console.log ("Album ID:", albumId);
console.log("Stats:", stats);
albumRating.textContent =
stats.average_rating !== null
? stats.average_rating + "/10"
: "No Ratings";

reviewCount.textContent =
stats ? stats.review_count + " Reviews" : "Unavailable";

}
loadAlbum();

async function loadReviews() {
    const { data, error } = await supabaseClient
    .from("reviews")
    .select(`
        *,
        profiles (
        username
        )
        `)
    .eq("album_id", albumId)
    .order("created_at", { ascending: false})
.range(
    (currentPage - 1) * reviewsPerPage,
    currentPage * reviewsPerPage - 1
);
const { count, error: countError } = await supabaseClient
.from ("reviews")
.select ("*", {count: "exact", head: true})
.eq("album_id", albumId);
const totalReviews = count
totalPages = Math.ceil(count / reviewsPerPage)
const pageNumber = document.querySelector("#page-number");
pageNumber.textContent = currentPage + " / " + totalPages;
console.log ("Count:", count);
console.log ("Total Pages:", totalPages);
console.log ("Current Page:", currentPage);
    if (error) {
        console.error(error);
        return;
    }

    const reviewsList = document.querySelector("#reviews-list");
    reviewsList.innerHTML = "";

    data.forEach(function(review){
review.rating
review.title
review.content
review.profiles.username



const reviewCard = document.createElement("div");

reviewCard.classList.add("review-card");

const title = document.createElement("h3");
title.textContent = review.title || "";

const username = document.createElement("p");
username.textContent = review.profiles.username;

const rating = document.createElement("p");
rating.textContent = review.rating + "/10";
rating.classList.add("review-content")
        
const content = document.createElement("p");
content.textContent = review.content ||"";



reviewCard.appendChild(title);
reviewCard.appendChild(username);
reviewCard.appendChild(rating);
reviewCard.appendChild(content);

reviewsList.appendChild(reviewCard);

    });
}
let currentPage = 1;
let totalPages = 1;
const reviewsPerPage = 5;

const nextButton = document.querySelector("#next-page");

nextButton.addEventListener("click", function() {

    if (currentPage < totalPages) {
    currentPage++;
    loadReviews();
    }
});

const previousButton = document.querySelector("#previous-page");

previousButton.addEventListener("click", function() {
   if (currentPage > 1) {
    currentPage--;
    loadReviews();
   }






});


loadReviews();





