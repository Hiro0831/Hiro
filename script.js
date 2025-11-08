const button = document.getElementById('surpriseButton');
const imageContainer = document.getElementById('imageContainer');
const heartsContainer = document.getElementById('hearts-container');
const bgMusic = document.getElementById('bgMusic');

const surprises = [
    {
        src: 'youandme/photo_2023-06-23_00-07-13.jpg',
        message: 'I love you in every universe. 🌌'
    },
    {
        src: 'youandme/Almost_photo_2023-06-23_00-08-40.jpg',
        message: 'I like remembering the first time I saw you. 💟'
    },
    {
        src: 'youandme/photo_2023-06-27_00-17-38.jpg',
        message: 'Your smile is my favorite view. 🥰'
    },
    {
        src: 'youandme/photo_2023-06-27_16-14-35.jpg',
        message: 'I love you more than words can say. 💟'
    }
];

 const messages = [
      "Hey Gorgeous, click me! 😘",
      "click me again! 😉",
      "again!! 🥰",
      "and again!!! 😍",
      "and for the last one!!!! 😝"
    ];

    let index = 0;

    // When button is clicked
    button.addEventListener("click", () => {
      // Move to next message (loop back if at the end)
      index = (index + 1) % messages.length;
      button.textContent = messages[index];
    });

let currentIndex = 0;

// Play music when user clicks for the first time
let musicStarted = false;

button.addEventListener('click', () => {
    imageContainer.style.display = 'block';

    if (!musicStarted) {
        bgMusic.play().catch(() => {
            console.log("User interaction required for autoplay.");
        });
        musicStarted = true;
    }

    if (currentIndex >= surprises.length) {
        button.innerText = "I love youuuu! 🥰";
        button.disabled = true;
        button.style.opacity = 0.8;
        return;
    }

    const surprise = surprises[currentIndex];

    const wrapper = document.createElement('div');
    wrapper.classList.add('img-wrapper');

    const img = document.createElement('img');
    img.src = surprise.src;
    img.alt = "Hey Miss! How can you be so Beautiful?";

    const hoverText = document.createElement('div');
    hoverText.classList.add('hover-text');
    hoverText.innerText = surprise.message;

    wrapper.appendChild(img);
    wrapper.appendChild(hoverText);
    imageContainer.appendChild(wrapper);

    currentIndex++;
});

// Floating hearts
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '🥰 😍';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    heartsContainer.appendChild(heart);

    // Remove hearts after animation ends
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Generate hearts every 500ms
setInterval(createHeart, 500);

// Fade in the background music
function fadeInMusic(audio, duration = 3000) {
    audio.volume = 0;
    audio.play();
    const step = 0.05;
    const interval = duration / (1 / step);
    const fadeIn = setInterval(() => {
        if (audio.volume < 1) {
            audio.volume = Math.min(1, audio.volume + step);
        } else {
            clearInterval(fadeIn);
        }
    }, interval);
}
