// review section

$(document).ready(function () {
  let currentIndex = 0;

  const cardWidth = $(".r-card").outerWidth(true); // width + margin
  const totalCards = $(".review-track .r-card").length;

  function updateSlider() {
    const translateX = -(currentIndex * cardWidth);
    $(".review-track").css("transform", `translateX(${translateX}px)`);
  }

  $(".next").click(function () {
    if (currentIndex < totalCards - 1) {
      currentIndex++;
      updateSlider();
    }
  });

  $(".prev").click(function () {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  });
});

// ======================nav section=========================


  // ================================================================


const playButtons = document.querySelectorAll(".video-wrapper");
const popup = document.getElementById("videoPopup");
const popupVideo = document.getElementById("popupVideo");
const closePopup = document.getElementById("closePopup");

// Open popup with selected video
playButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    let videoSrc = btn.getAttribute("data-video");
    popupVideo.src = videoSrc;
    popup.style.display = "flex";
    popupVideo.play();
  });
});

// Close popup
closePopup.addEventListener("click", () => {
  popup.style.display = "none";
  popupVideo.pause();
  popupVideo.currentTime = 0;
});


// $(".navbar-toggler").click(function () {
//   $("#navbarNav").toggle();
// });



$(".navbar-toggler").click(function () {
  $("#navbarNav").slideToggle(300); // smooth open & close
});
