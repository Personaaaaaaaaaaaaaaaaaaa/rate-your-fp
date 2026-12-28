async function loadAlbumStats(albumId) {
    const { data, error } = await supabaseClient
    .rpc("get_album_stats", {
        album_id_input: albumId
    });





if (error) {
    console.error(error);
    return;

}

return data[0];
}