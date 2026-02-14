const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const questionSection = document.getElementById('question-section');
const successSection = document.getElementById('success-section');

let noClickCount = 0;
let yesScale = 1;
let noScale = 1;

noBtn.addEventListener('click', () => {
    noClickCount++;

    // --- YES BUTTON LOGIC ---
    // Make Yes button bigger every click
    yesScale += 0.2;
    yesBtn.style.transform = `scale(${yesScale})`;

    // --- NO BUTTON LOGIC ---
    // 1. Shrink No button, but stop at 0.6 (so it's still clickable)
    // We decrease it by 0.1 every time.
    if (noScale > 0.6) {
        noScale -= 0.1;
    }
    noBtn.style.transform = `scale(${noScale})`;

    // 2. Move No button
    // We need to calculate a random position within the screen
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // Generate random X and Y coordinates
    // We subtract approx 100px to keep it away from the very edge
    const randomX = Math.random() * (windowWidth - 150);
    const randomY = Math.random() * (windowHeight - 100);

    // Apply the new position
    // We use 'fixed' position so it breaks out of the layout flow
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
});

yesBtn.addEventListener('click', () => {
    questionSection.style.display = 'none';
    successSection.classList.remove('hidden');
});
