// A. Make an array containing at least 5 JavaScript objects (NBA themed)
let nbaPlayers = [
    { name: "LeBron James", team: "Lakers", pointsPerGame: 25, position: "Forward" },
    { name: "Stephen Curry", team: "Warriors", pointsPerGame: 30, position: "Guard" },
    { name: "Giannis Antetokounmpo", team: "Bucks", pointsPerGame: 28, position: "Forward" },
    { name: "Nikola Jokic", team: "Nuggets", pointsPerGame: 27, position: "Center" },
    { name: "Luka Doncic", team: "Mavericks", pointsPerGame: 32, position: "Guard" }
];

// B. Use forEach() to print each object in the array
nbaPlayers.forEach(player => {
    console.log(player);
});

// C. Demonstrate push() - adds a new object at the end
nbaPlayers.push({ name: "Jayson Tatum", team: "Celtics", pointsPerGame: 26, position: "Forward" });
console.log("After push:", nbaPlayers);

// D. Demonstrate unshift() - adds a new object at the start
nbaPlayers.unshift({ name: "Kevin Durant", team: "Suns", pointsPerGame: 29, position: "Forward" });
console.log("After unshift:", nbaPlayers);

// E. Demonstrate filter() - get players averaging more than 28 points
let topScorers = nbaPlayers.filter(player => player.pointsPerGame > 28);
console.log("Top Scorers:", topScorers);

// F. Demonstrate map() - create an array of player names
let playerNames = nbaPlayers.map(player => player.name);
console.log("Player Names:", playerNames);

// G. Demonstrate reduce() - total average points of all players
let totalPoints = nbaPlayers.reduce((sum, player) => sum + player.pointsPerGame, 0);
console.log("Total Points of All Players:", totalPoints);

// H. Demonstrate some() - check if any player is from the Lakers
let hasLakersPlayer = nbaPlayers.some(player => player.team === "Lakers");
console.log("Has Lakers Player:", hasLakersPlayer);

// I. Demonstrate every() - check if every player scores above 20 points
let allScoreAbove20 = nbaPlayers.every(player => player.pointsPerGame > 20);
console.log("All players score above 20:", allScoreAbove20);