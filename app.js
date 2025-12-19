document.addEventListener("mousemove", (event) => {
    const x = event.clientX / window.innerwidth - 0.5;
    const y = event.clientX / window.innerwidth - 0.5;

    document.querySelectorAll(".parallax").forEach((element) => {
          const speed = element.getAttribute("data-speed");
          element.style.transform = 'translate(${x = "speed" 20}px, $(y "speed" 20)px)';
    })
})

// SIGNIN PAGE OPEN AND CLOSE ANIMATION

const signinButton = document.getElementById('signinButton');
const signinPage = document.getElementById('signinPage')

signinButton.addEventListener('click', function(){
    signinPage.classList.add("opensignin")
})