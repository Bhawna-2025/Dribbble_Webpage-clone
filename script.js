const playlistvideos=[
    "assets/first video.mp4",
    "assets/intro_video.mp4",
    "assets/secvideo.mp4",
    "assets/thirdvideo.mp4",   
    "assets/fourthvedio.mp4",
    "assets/fifthvideo.mp4",
    "assets/sixthvideo.mp4",
    "assets/seventhvidro.mp4",
    "assets/eightvideo.mp4",
    "assets/ninthvideo.mp4",
    "assets/tenthvideo.mp4",
    "assets/11thvideo.mp4",
]

let rightdbba= document.querySelector('.right');

//creating one video element only
    let video=document.createElement('video');
    video.controls=true;
    video.autoplay=true;
    video.loop=true;
    video.muted=true;
    rightdbba.appendChild(video);

let currentvideo=0;

function playcurrentVideo(index){
    video.src=playlistvideos[index];
    video.play();

}
playcurrentVideo(currentvideo);

video.addEventListener("ended",()=>{
    currentvideo++;
    if(currentvideo<playlistvideos.length){
        playcurrentVideo(currentvideo);
    }
    else{
        currentvideo=0;
        playcurrentVideo(currentvideo);
        console.log("restarted");
    }
})
