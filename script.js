window.onload = () => {
    // Start animations
    const timeout = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(timeout);
    }, 1000);

    const music = document.getElementById('bgMusic');
    
    // Function to try and play audio
    const playAudio = () => {
        music.play().then(() => {
            console.log("Playback started successfully");
        }).catch(error => {
            console.log("Playback blocked by browser. Waiting for user interaction.");
            
            // Fallback: If blocked, play as soon as she clicks anywhere on the page
            document.addEventListener('click', () => {
                music.play();
            }, { once: true });
        });
    };

    // Attempt to play immediately
    music.volume = 0.5;
    playAudio();
};