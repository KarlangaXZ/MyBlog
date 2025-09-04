// Función para cargar los proyectos de GitHub
async function loadGitHubProjects() {
  const username = "KarlangaXZ";
  const projectsContainer = document.getElementById("github-projects");

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos`
    );
    const repos = await response.json();

    // Ordenar repositorios por fecha de actualización
    repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

    projectsContainer.innerHTML = "";

    repos.forEach((repo) => {
      const projectCard = document.createElement("div");
      projectCard.className = "project-card";

      const projectContent = document.createElement("div");
      projectContent.className = "project-content";

      const title = document.createElement("h3");
      title.textContent = repo.name;

      const description = document.createElement("p");
      description.textContent = repo.description || "Sin descripción";

      const technologies = document.createElement("p");
      technologies.className = "technologies";
      technologies.textContent = `Lenguaje principal: ${
        repo.language || "No especificado"
      }`;

      const links = document.createElement("div");
      links.className = "project-links";

      const repoLink = document.createElement("a");
      repoLink.href = repo.html_url;
      repoLink.target = "_blank";
      repoLink.className = "social-link";
      repoLink.textContent = "Ver Repositorio";

      links.appendChild(repoLink);
      projectContent.appendChild(title);
      projectContent.appendChild(description);
      projectContent.appendChild(technologies);
      projectContent.appendChild(links);
      projectCard.appendChild(projectContent);

      projectsContainer.appendChild(projectCard);
    });
  } catch (error) {
    console.error("Error al cargar los proyectos:", error);
    projectsContainer.innerHTML =
      "<p>Error al cargar los proyectos. Por favor, intenta más tarde.</p>";
  }
}

// Cargar proyectos cuando la página esté lista
document.addEventListener("DOMContentLoaded", loadGitHubProjects);

// Añadir efecto de scroll suave para la navegación
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});
