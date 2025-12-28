
// Check for Username from Login Page
const storedUser = localStorage.getItem("myTunesUser");
if (storedUser) {
    document.getElementById("displayUsername").innerText = storedUser;
}

// --- DATA ---
function generateSongs(albumType) {
    return [
        { title: `Intro to ${albumType}`, artist: "Various Artists", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
        { title: `${albumType} Vibes`, artist: "NCS Release", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
        { title: `Deep ${albumType}`, artist: "Featured Artist", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
        { title: `${albumType} Anthem`, artist: "Top Hit", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" },
        { title: `Outro ${albumType}`, artist: "The Band", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" }
    ];
}

const albums = [
    { title: "Gaming Mix 2025", artist: "NCS & more", cover: "https://picsum.photos/seed/101/300/300", songs: generateSongs("Gaming") },
    { title: "Lofi Study Beats", artist: "Chillhop Music", cover: "https://picsum.photos/seed/202/300/300", songs: generateSongs("Lofi") },
    { title: "Gym Hardstyle", artist: "Zyzz Legacy", cover: "https://picsum.photos/seed/303/300/300", songs: generateSongs("Hardstyle") },
    { title: "Top Hits Global", artist: "Viral 50", cover: "https://picsum.photos/seed/404/300/300", songs: generateSongs("Pop") },
    { title: "Night Drive Phonk", artist: "Drift Music", cover: "https://picsum.photos/seed/505/300/300", songs: generateSongs("Phonk") },
    { title: "NCS Best Of", artist: "NoCopyrightSounds", cover: "https://picsum.photos/seed/606/300/300", songs: generateSongs("NCS") },
    { title: "Acoustic Chill", artist: "Unplugged", cover: "https://picsum.photos/seed/707/300/300", songs: generateSongs("Acoustic") },
    { title: "Rap Caviar", artist: "Hip Hop Essentials", cover: "https://picsum.photos/seed/808/300/300", songs: generateSongs("Rap") },
    { title: "Synthwave 80s", artist: "Retro Future", cover: "https://picsum.photos/seed/909/300/300", songs: generateSongs("Synth") },
    { title: "Classical Focus", artist: "Mozart & Bach", cover: "https://picsum.photos/seed/111/300/300", songs: generateSongs("Classical") },
    { title: "Rock Classics", artist: "Legends Never Die", cover: "https://picsum.photos/seed/222/300/300", songs: generateSongs("Rock") },
    { title: "Party Anthems", artist: "Dance Floor", cover: "https://picsum.photos/seed/333/300/300", songs: generateSongs("Party") }
];

let myLibrary = [{ title: "My Favorites", artist: "By Zain", cover: "https://via.placeholder.com/300/5a2d82/ffffff?text=My+Playlist" }];
let myLikedSongs = [albums[0].songs[0]];

// --- RENDER GRID ---
function initGrid() {
    const container = document.getElementById('albumGridContainer');
    container.innerHTML = '';
    albums.forEach((album, index) => {
        const div = document.createElement('div');
        div.className = 'card';
        div.setAttribute('onclick', `openAlbum(${index})`);
        div.innerHTML = `<img src="${album.cover}"><h3>${album.title}</h3><p>${album.artist}</p>`;
        container.appendChild(div);
    });
}
initGrid();

// --- NAVIGATION ---
function hideAllViews() {
    document.getElementById('homeView').style.display = 'none';
    document.getElementById('libraryView').style.display = 'none';
    document.getElementById('likedView').style.display = 'none';
    document.getElementById('albumDetailView').style.display = 'none';
    document.getElementById('nav-home').classList.remove('active');
    document.getElementById('nav-lib').classList.remove('active');
    document.getElementById('nav-liked').classList.remove('active');
}
function showHome() { hideAllViews(); document.getElementById('homeView').style.display = 'block'; document.getElementById('pageTitle').innerText = "Good Evening"; document.getElementById('nav-home').classList.add('active'); }

// --- LIBRARY ---
function showLibrary() {
    hideAllViews(); document.getElementById('libraryView').style.display = 'block'; document.getElementById('pageTitle').innerText = "Your Library"; document.getElementById('nav-lib').classList.add('active');
    const container = document.getElementById('libraryView'); container.innerHTML = '';
    myLibrary.forEach((item, index) => {
        const div = document.createElement('div'); div.className = 'card'; div.onclick = function () { openAlbum(0); };
        div.innerHTML = `<button class="remove-card-btn" onclick="removeFromLibrary(${index}, event)">✕</button><img src="${item.cover}"><h3>${item.title}</h3><p>${item.artist}</p>`;
        container.appendChild(div);
    });
    const clear = document.createElement('div'); clear.className = 'clearfix'; container.appendChild(clear);
}
function toggleLibrary(index) {
    const album = albums[index]; const idx = myLibrary.findIndex(i => i.title === album.title);
    if (idx === -1) { myLibrary.push({ title: album.title, artist: album.artist, cover: album.cover }); alert("Album saved!"); }
    else { myLibrary.splice(idx, 1); alert("Album removed."); }
    openAlbum(index);
}
function removeFromLibrary(index, event) { event.stopPropagation(); myLibrary.splice(index, 1); showLibrary(); }

// --- LIKED SONGS ---
function showLiked() {
    hideAllViews(); document.getElementById('likedView').style.display = 'block'; document.getElementById('pageTitle').innerText = "Liked Songs"; document.getElementById('nav-liked').classList.add('active');
    const container = document.getElementById('likedSongsContainer'); container.innerHTML = '';
    myLikedSongs.forEach((song, i) => {
        const div = document.createElement('div'); div.className = 'song-item clearfix'; div.setAttribute('onclick', `playMusic('${song.url}', '${song.title}', '${song.artist}', 'like-${i}')`);
        div.innerHTML = `<div class="song-info"><b>${song.title}</b><span>${song.artist}</span></div><div class="play-icon" id="like-${i}">▶</div>`;
        container.appendChild(div);
    });
}
function toggleLike(albumIndex, songIndex) {
    event.stopPropagation(); const song = albums[albumIndex].songs[songIndex]; const heartBtn = document.getElementById(`heart-${albumIndex}-${songIndex}`);
    const idx = myLikedSongs.findIndex(s => s.title === song.title);
    if (idx === -1) { myLikedSongs.push(song); heartBtn.classList.add('active'); heartBtn.innerText = "❤️"; }
    else { myLikedSongs.splice(idx, 1); heartBtn.classList.remove('active'); heartBtn.innerText = "♡"; }
}

// --- ALBUM DETAIL ---
function openAlbum(index) {
    hideAllViews(); document.getElementById('albumDetailView').style.display = 'block';
    const album = albums[index]; const isInLib = myLibrary.some(i => i.title === album.title);
    document.getElementById('albumTitleDisplay').innerHTML = `${album.title} <button class="${isInLib ? 'save-album-btn saved' : 'save-album-btn'}" onclick="toggleLibrary(${index})">${isInLib ? '✔️ Saved' : '➕ Save Album'}</button>`;
    const container = document.getElementById('albumSongsContainer'); container.innerHTML = '';
    album.songs.forEach((song, i) => {
        const isLiked = myLikedSongs.some(s => s.title === song.title);
        const div = document.createElement('div'); div.className = 'song-item clearfix'; div.setAttribute('onclick', `playMusic('${song.url}', '${song.title}', '${song.artist}', 'album-${i}')`);
        div.innerHTML = `<div class="song-info"><b>${i + 1}. ${song.title}</b><span>${song.artist}</span></div><span id="heart-${index}-${i}" class="${isLiked ? 'heart-btn active' : 'heart-btn'}" onclick="toggleLike(${index}, ${i})">${isLiked ? '❤️' : '♡'}</span><div class="play-icon" id="album-${i}">▶</div>`;
        container.appendChild(div);
    });
}

// --- PLAYER ---
let currentSongUrl = "";
function playMusic(url, title, artist, iconId) {
    const player = document.getElementById('audioControl'); const clickedIcon = document.getElementById(iconId);
    if (currentSongUrl === url) {
        if (player.paused) { player.play(); clickedIcon.innerText = "⏸"; } else { player.pause(); clickedIcon.innerText = "▶"; }
    } else {
        document.querySelectorAll('.play-icon').forEach(icon => icon.innerText = "▶");
        currentSongUrl = url; player.src = url; document.getElementById('playerTitle').innerText = title; document.getElementById('playerArtist').innerText = artist; document.getElementById('playerImg').src = "https://picsum.photos/seed/500/50/50";
        player.play(); clickedIcon.innerText = "⏸";
    }
}

// --- BLEND ---
function openBlend() { document.getElementById('blendModal').style.display = 'block'; }
function closeBlend() { document.getElementById('blendModal').style.display = 'none'; }
function copyInvite() {
    var copyText = document.getElementById("blendLinkInput"); copyText.select(); navigator.clipboard.writeText(copyText.value);
    var btn = document.getElementById("copyBtn"); btn.innerText = "Copied!"; btn.style.backgroundColor = "#1db954";
    setTimeout(function () { btn.innerText = "Copy"; btn.style.backgroundColor = "#d03c3c"; }, 2000);
}
window.onclick = function (event) { if (event.target == document.getElementById('blendModal')) { closeBlend(); } }