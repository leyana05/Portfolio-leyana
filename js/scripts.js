let aboutMeData;

const fetchAboutMe = async () => {
  try {
    const response = await fetch('../starter/data/aboutMeData.json'); 
    aboutMeData = await response.json(); 
  } catch (error) {
    console.error("Error fetching About Me data:", error);
  }
};

const renderAboutMe = () => {
  const aboutMeContainer = document.getElementById('aboutMe');
  if (!aboutMeContainer) {
    console.error("AboutMe element not found");
    return;
  }

  const p = document.createElement('p');
  p.textContent = aboutMeData?.aboutMe || "About me text missing...";
  aboutMeContainer.appendChild(p);

  const div = document.createElement('div');
  div.classList.add('headshotContainer');

  const img = document.createElement('img');
  img.setAttribute('src', aboutMeData?.headshot || '../starter/images/headshot_placeholder.webp');
  img.setAttribute('alt', 'Headshot');

  div.appendChild(img);
  aboutMeContainer.appendChild(div);
};

/////
let projectsData = [];

async function fetchProjects() {
  try {
      const res = await fetch("../starter/data/projectsData.json");
      projectsData = await res.json();

      populateProjectCards();
      setDefaultSpotlight();
      setupArrows();
  } catch (error) {
      console.error("Error fetching Projects data:", error);
  }
}

function populateProjectCards() {
  const list = document.getElementById("projectList");
  list.innerHTML = ""; // clear existing content

  projectsData.forEach(project => {
      const card = document.createElement("div");
      card.classList.add("projectCard");
      card.id = project.project_id;

      card.style.backgroundImage = `url(${project.card_image})`;

      card.innerHTML = `
          <h3>${project.project_name}</h3>
          <p>${project.short_description || ""}</p>
      `;

      card.addEventListener("click", () => {
          updateSpotlight(project);
      });

      list.appendChild(card);
  });
}

function setDefaultSpotlight() {
  if (projectsData.length > 0) {
      updateSpotlight(projectsData[0]);
  }
}

function updateSpotlight(project) {
  const spotlight = document.getElementById("projectSpotlight");
  const titles = document.getElementById("spotlightTitles");

  spotlight.style.backgroundImage = `url(${project.spotlight_image || project.card_image})`;

  titles.innerHTML = `
    <h2>${project.project_name}</h2>
    <p>${project.long_description || ""}</p>
    ${project.external_link ? `<a href="${project.external_link}" target="_blank">Visit Project</a>` : ""}
  `;
}

/////
function setupArrows() {
  const list = document.getElementById("projectList");
  const left = document.querySelector(".arrow-left");
  const right = document.querySelector(".arrow-right");

  const scrollAmount = 300;

  left.replaceWith(left.cloneNode(true));
  right.replaceWith(right.cloneNode(true));

  const newLeft = document.querySelector(".arrow-left");
  const newRight = document.querySelector(".arrow-right");

  const isHorizontal = getComputedStyle(list).flexDirection === "row";

  if (isHorizontal) {
    newLeft.addEventListener("click", () => {
      list.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    });
    newRight.addEventListener("click", () => {
      list.scrollBy({ left: scrollAmount, behavior: "smooth" });
    });
  } else {
    newLeft.addEventListener("click", () => {
      list.scrollBy({ top: -scrollAmount, behavior: "smooth" });
    });
    newRight.addEventListener("click", () => {
      list.scrollBy({ top: scrollAmount, behavior: "smooth" });
    });
  }
}

//////////
function setupFormValidation() {
  const emailInput = document.getElementById("contactEmail");
  const msgInput = document.getElementById("contactMessage");
  const emailError = document.getElementById("emailError");
  const msgError = document.getElementById("messageError");
  const charactersLeft = document.getElementById("charactersLeft");
  const form = document.getElementById("formSection");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
  const invalidCharRegex = /[^a-zA-Z0-9@._-]/;

  msgInput.addEventListener("input", () => {
      const length = msgInput.value.length;
      charactersLeft.textContent = `Characters: ${length}/300`;

      if (length > 300) {
          msgError.textContent = "Message cannot exceed 300 characters.";
      } else {
          msgError.textContent = "";
      }
  });

  form.addEventListener("submit", (e) => {
      let valid = true;

      if (!emailRegex.test(emailInput.value)) {
          emailError.textContent = "Invalid email format. Example: example@mail.com";
          valid = false;
      } else if (invalidCharRegex.test(emailInput.value)) {
          emailError.textContent = "Email contains forbidden characters.";
          valid = false;
      } else {
          emailError.textContent = "";
      }

      if (msgInput.value.trim() === "") {
          msgError.textContent = "Message cannot be empty.";
          valid = false;
      } else if (msgInput.value.length > 300) {
          msgError.textContent = "Message exceeds 300 characters.";
          valid = false;
      } else {
          msgError.textContent = "";
      }

      if (!valid) e.preventDefault();
  });
}

////////////////
async function init() {
  await fetchAboutMe();
  renderAboutMe();
  await fetchProjects();
  setupFormValidation();
}
init();
