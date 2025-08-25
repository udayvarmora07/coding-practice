const userVideo = document.getElementById("user-video");
const startBtn = document.getElementById("startBtn")

const state = { media: null }

const socket = io()

startBtn.addEventListener("click", (e) => {
    const mediaRecorder = new MediaRecorder(state.media, {
        audioBitsPerSecond: 128000,
        videoBitsPerSecond: 2500000,
        framerate: 25
    });

    mediaRecorder.ondataavailable = (ev) => {
        console.log("binary data available: ", ev.data);
        socket.emit("binarystream", ev.data)
    }

    mediaRecorder.start(25);
})

window.addEventListener("load", async (e) => {
    const media = await navigator.mediaDevices.getDisplayMedia({
        video: true
    })
    state.media = media;
    userVideo.srcObject = media;
})