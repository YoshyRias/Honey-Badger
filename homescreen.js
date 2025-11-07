function showHomeScreen() {
    // Code to display the home screen
    const homeScreen = document.createElement("div");
    homeScreen.id = "home-screen";
    homeScreen.innerHTML = `
        <h1>Welcome to Honey Badger Bird</h1>
        <p>Help the honey badger fly through the obstacles!</p>
        <button id="start-game-btn">Start Game</button>
    `;
    homeScreen.style.backgroundColor = "#a3d9ff";

    const startGameBtn = document.createElement("button");
    startGameBtn.id = "start-game-btn";
    startGameBtn.textContent = "Start Game";
    startGameBtn.addEventListener("click", () => {
        // Start the game
        document.body.removeChild(homeScreen);
        gameLoop();
    });
    
    
    document.body.appendChild(homeScreen);
    homeScreen.appendChild(startGameBtn);

}