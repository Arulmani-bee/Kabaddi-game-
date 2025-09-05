// Team names + colors

const teams = [

  { name: "Sarpatta Parambarai", color: "#d62828" },

  { name: "Tamil Thalaivas", color: "#7209b7" },

  { name: "Pirates of the Caribbean", color: "#ffb703" },

  { name: "Ghilli", color: "#219ebc" },

  { name: "Vennila Kabadi Kuzhu", color: "#06d6a0" },

  { name: "Kennedy Club", color: "#ef476f" },

  { name: "Idiyappa Parambarai", color: "#8338ec" },

  { name: "Arul mani Kabadi Kuzhu", color: "#ff006e" },

  { name: "Patna Pirates", color: "#2a9d8f" },

  { name: "Lightning Super Stars", color: "#f77f00" }

];

// Generate random players

function generatePlayers(count) {

  const players = [];

  for (let i = 1; i <= count; i++) {

    players.push({

      name: "Player " + i,

      height: (160 + Math.floor(Math.random() * 30)) + " cm",

      weight: (60 + Math.floor(Math.random() * 30)) + " kg",

      category: ["Lightweight", "Middleweight", "Heavyweight"][Math.floor(Math.random() * 3)],

      matchDate: `2025-09-${10 + Math.floor(Math.random() * 10)}`,

      matchTime: `${15 + Math.floor(Math.random() * 5)}:00`

    });

  }

  return players;

}

// Render Teams Page

function renderTeams() {

  const content = document.getElementById("content");

  content.innerHTML = `<h2>Teams & Players</h2><div id="teams-container"></div>`;

  const container = document.getElementById("teams-container");

  teams.forEach(team => {

    const teamCard = document.createElement("div");

    teamCard.classList.add("team-card");

    teamCard.style.background = team.color;

    const teamTitle = document.createElement("h3");

    teamTitle.textContent = team.name;

    teamTitle.style.color = "#fff";

    teamCard.appendChild(teamTitle);

    const table = document.createElement("table");

    table.classList.add("player-table");

    const thead = document.createElement("thead");

    thead.innerHTML = `

      <tr>

        <th style="background:${team.color}; color:white;">Name</th>

        <th style="background:${team.color}; color:white;">Height</th>

        <th style="background:${team.color}; color:white;">Weight</th>

        <th style="background:${team.color}; color:white;">Category</th>

        <th style="background:${team.color}; color:white;">Date</th>

        <th style="background:${team.color}; color:white;">Time</th>

      </tr>

    `;

    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    generatePlayers(5).forEach(player => {

      const row = document.createElement("tr");

      row.innerHTML = `

        <td>${player.name}</td>

        <td>${player.height}</td>

        <td>${player.weight}</td>

        <td>${player.category}</td>

        <td>${player.matchDate}</td>

        <td>${player.matchTime}</td>

      `;

      tbody.appendChild(row);

    });

    table.appendChild(tbody);

    teamCard.appendChild(table);

    container.appendChild(teamCard);

  });

}

// Generate Fixtures

function generateFixtures(num) {

  const fixtures = [];

  for (let i = 0; i < num; i++) {

    let team1 = teams[Math.floor(Math.random() * teams.length)].name;

    let team2;

    do {

      team2 = teams[Math.floor(Math.random() * teams.length)].name;

    } while (team1 === team2);

    fixtures.push({

      team1,

      team2,

      date: `2025-09-${10 + i}`,

      time: `${17 + (i % 3)}:00`

    });

  }

  return fixtures;

}

// Render Fixtures Page

function renderFixtures() {

  const content = document.getElementById("content");

  content.innerHTML = `<h2>Upcoming Fixtures</h2>`;

  const fixtures = generateFixtures(8);

  fixtures.forEach(match => {

    const card = document.createElement("div");

    card.classList.add("fixture-card");

    card.innerHTML = `

      <h3>${match.team1} 🆚 ${match.team2}</h3>

      <p><strong>Date:</strong> ${match.date}</p>

      <p><strong>Time:</strong> ${match.time}</p>

    `;

    content.appendChild(card);

  });

}

// Navbar switching

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

  link.addEventListener("click", e => {

    e.preventDefault();

    const page = link.dataset.page;

    if (page === "home" || page === "teams") renderTeams();

    else if (page === "fixtures") renderFixtures();

    else {

      document.getElementById("content").innerHTML =

        `<h2>${page.charAt(0).toUpperCase() + page.slice(1)} Page Coming Soon...</h2>`;

    }

    // Close mobile menu

    document.querySelector(".nav-links").classList.remove("active");

  });

});

// Hamburger menu toggle

const hamburger = document.querySelector(".hamburger");

hamburger.addEventListener("click", () => {

  document.querySelector(".nav-links").classList.toggle("active");

});

// Load default page

renderTeams();