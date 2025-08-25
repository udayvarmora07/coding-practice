var canvasElement = document.getElementById("canvasElement");
var ctx = canvasElement.getContext("2d");
var video = document.getElementById("video");

let model;
let multiplePersonCount = 0;
let count = 0;

window.onload = async () => {
  // model = await cocoSsd.load();
  model = await cocoSsd.load({ base: "mobilenet_v2" });
};

if (
  navigator.getUserMedia ||
  navigator.webkitGetUserMedia ||
  navigator.mozGetUserMedia ||
  navigator.msGetUserMedia
) {
  navigator.mediaDevices
    .getUserMedia({ video: true, audio: false })
    .then(function (stream) {
      video.srcObject = stream;
    })
    .catch(function (err) {
      console.log("Something went wrong!");
    });
}

video.addEventListener(
  "play",
  function () {
    setInterval(cocossd, 100, video, ctx, 640, 480);
  },
  false
);

async function cocossd(video, ctx, width, height) {
  // if (multiplePersonCount > 1) {
  //   count++;
  // } else if (count > 3 && multiplePersonCount > 1) {
  //   console.log("multiple-person detected");
  //   alert("multiple person detected");
  // }

  const result = await model.detect(video);
  console.log("result: ", result);

  ctx.drawImage(video, 0, 0, width, height);
  ctx.font = "20px Arial";

  if (result.length > 0) {
    for (let i = 0; i < result.length; i++) {
      // if (result.length > 1 ) {
      //   // console.log("multiple person....");
        
      //   // Object.keys(result[i]).forEach((key) => {
      //     if(result[i][`class`] == 'person') {
      //       multiplePersonCount++;
      //       console.log("multiplePersonCount: ", multiplePersonCount);
      //     }
      //   // })
      // }

      ctx.beginPath();
      ctx.rect(...result[i].bbox);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "yellow";
      ctx.fillStyle = "blue";
      ctx.stroke();
      ctx.fillText(
        result[i].score.toFixed(3) + " " + result[i].class,
        result[i].bbox[0],
        result[i].bbox[1] > 10 ? result[i].bbox[1] - 5 : 10
      );
    }
  } else {
    console.log("No object detected!");
  }
}

// setInterval(() => {
//   if (multiplePersonCount > 1) {
//     count++;
//   } else if (count > 3 && multiplePersonCount > 1) {
//     console.log("multiple-person detected");
//     alert("multiple person detected");
//   }
// }, 100);
