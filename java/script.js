console.log("Javascript is linked")
const more = document.querySelector("#more");
const more2 = document.querySelector("#more2");

if (more && more2) {
more.addEventListener("click", function () {
    more2.classList.toggle("visible");
    });
}


//$("#message").text("Hello!");


const images = document.querySelectorAll('.image1[image-info]');
const infoBox = document.getElementById('info-box');
const infoText = document.getElementById('info-text');

images.forEach(image => {
    image.addEventListener('click', function () {
        const alreadyOpen = image.nextElementSibling === infoBox
            && !infoBox.classList.contains('more2');

        if (alreadyOpen) {
            infoBox.classList.add('more2');
            return;
        }

        infoText.textContent = image.getAttribute('image-info');
        image.after(infoBox);
        infoBox.classList.remove('more2');
    });
});
const captureSound = document.getElementById("captureSound");

if (captureSound) {
    const playImages = document.querySelectorAll(".image1");

    playImages.forEach(image => {
        image.addEventListener("click", function () {
            captureSound.currentTime = 0;
            captureSound.play();
        });
    });
}
;