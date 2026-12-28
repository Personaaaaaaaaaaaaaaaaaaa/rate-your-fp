


function createAlbumCard (album) {

    let albumcard = document.createElement("article");
    albumcard.classList.add("album-card");

 let albumname = document.createElement("h3");
let albumlink = document.createElement("a");
albumlink.textContent = album.title;
albumlink.href = `album.html?id=${album.id}`;






    albumname.appendChild(albumlink);

 let albumartist = document.createElement("p");
    albumartist.textContent = album.artist;

     let albumyear = document.createElement("p");
    albumyear.textContent = album.year;

    let albumrating = document.createElement("p");
    let reviewcount = document.createElement("p");
   
    loadAlbumStats(album.id).then(function(stats) {
        albumrating.textContent = 
        stats.average_rating !== null
        ? stats.average_rating + "/10"
        : "No Ratings";
        reviewcount.textContent = 
        stats.review_count + " " + "Reviews";
    });

    albumcard.appendChild(albumname);
    albumcard.appendChild(albumartist);
    albumcard.appendChild(albumyear);
    albumcard.appendChild(albumrating);
    albumcard.appendChild(reviewcount);

    return albumcard;
}







let form = document.querySelector("#album-form")

if (form) {
    form.addEventListener ("submit", async function(event) {

event.preventDefault();



let title = document.querySelector("#title").value;
let artist = document.querySelector ("#artist").value;
let year = document.querySelector ("#year").value;
let albumLink1 = document.querySelector ("#album-link").value;

let album ={

     title: title,
     artist: artist,
     year: year
};

const { data, error } = await supabaseClient
.from ("albums")
.insert ([
{ 

    title: title,
    artist: artist,
    year: year,
    album_link: albumLink1
}
]);

if (error) {
    console.error(error);
    alert("Error adding album");

} else {
    alert("Album added");
    form.reset();
}

form.reset();

    });
}

let albumlist = document.querySelector("#albums-list")

if (albumlist) {
const params = new URLSearchParams(window.location.search);
const searchQuery = params.get("search");

async function loadAlbums() {
    let query = supabaseClient
    .from("albums")
    .select("*")
    .order("id", { ascending: false});

if (searchQuery) {
    query = query.or(
        `title.ilike.%${searchQuery}%,artist.ilike.%${searchQuery}%`
    );
}


const { data, error } = await query;

    if (error) {
        console.error(error);
        return;
    }

    albumlist.innerHTML = "";
    data.forEach(function(album) {
        let albumcard = createAlbumCard(album);
        albumlist.appendChild(albumcard);

    });
    }
if (albumlist) {
    loadAlbums();

}}

const searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const searchInput = document.querySelector("#search-input");
    const searchQuery = searchInput.value.trim();

    if (searchQuery === "") {
        return;






    }

   
   
   
   
   
   
   
    window.location.href = "catalogue.html?search=" + encodeURIComponent(searchQuery);
});

async function loadAlbumStats(albumId) {
    const { data, error } = await supabaseClient
    .rpc("get_album_stats", {
        album_id_input: albumId
    });
    if (error) {
        console.error(error);
        return;
    }
    console.log(data);

    return data[0];
}

