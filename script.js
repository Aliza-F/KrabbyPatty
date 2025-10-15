//MUSIC :OOOO
document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('toggleButton');
    const backgroundMusic = document.getElementById('backgroundMusic');
    let isMusicPlaying = false;

    toggleButton.addEventListener('click', function() {
        //changing the visuals of toggle button
        if (isMusicPlaying) {
            backgroundMusic.pause();
            toggleButton.textContent = '🔇';
        } else {
            backgroundMusic.play();
            toggleButton.textContent = '🔊';
        }
        isMusicPlaying = !isMusicPlaying;
    });
});