const inputTeamName = document.querySelector("#text-input");
const changeNameBtn = document.querySelector("#change-name");
const addPlayerBtn = document.querySelector("#add-player");
const aList = document.querySelector(".team-a-list");
const bList = document.querySelector(".team-b-list");
const teamAh2 = document.querySelector(".team-a-h2");
const teamBh2 = document.querySelector(".team-b-h2");
const teamLabelA = document.querySelector("#labelForA");
const teamLabelB = document.querySelector("#labelForB");

async function getUsers() {
  let userData = await fetch("https://randomuser.me/api/?inc=login");
  let data = await userData.json();
  return data.results[0].login.username;
}

async function addPlayer(teamet) {
  let newUser = await getUsers();
  const newLi = document.createElement("li");
  newLi.innerText = newUser;

  if (teamet === "teamA") {
    if (aList.children.length <= 4) {
      aList.append(newLi);
    } else if (bList.children.length <= 4) {
      bList.append(newLi);
    }
  } else if (teamet === "teamB") {
    if (bList.children.length <= 4) {
      bList.append(newLi);
    } else if (aList.children.length <= 4) {
      aList.append(newLi);
    }
  } else {
    console.log("Båda fulla :D");
  }
}

addPlayerBtn.addEventListener("click", () => {
  const checkedBtn = document.querySelector("input[name=teams]:checked");
  addPlayer(checkedBtn.id);
});

changeNameBtn.addEventListener("click", () => {
  const checkedBtn = document.querySelector("input[name=teams]:checked");
  changeName(checkedBtn.id);
});

function changeName(team) {
  const name = inputTeamName.value;
  if (team === "teamA") {
    teamAh2.innerText = name;
    teamLabelA.innerText = name;
  } else {
    teamBh2.innerText = name;
    teamLabelB.innerText = name;
  }
}
