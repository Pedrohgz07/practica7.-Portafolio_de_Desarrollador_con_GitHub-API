const GITHUB_USER = 'Pedrohgz07'; 


const profile = document.getElementById('profile');
const reposContainer = document.getElementById('repos');
const followersContainer = document.getElementById('followers');


fetch(`https://api.github.com/users/${GITHUB_USER}`)
  .then(response => response.json())
  .then(user => {
    profile.innerHTML = `
      <img src="${user.avatar_url}" alt="Avatar" class="avatar">
      <h1>${user.name || user.login}</h1>
      <p>${user.bio || 'Sin biografía disponible'}</p>
      <span> ${user.location || 'No especificada'}</span>
    `;
  })
  .catch(error => console.error('Error perfil:', error));


const repoURL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&direction=desc&per_page=10&type=owner`;

fetch(repoURL)
  .then(response => response.json())
  .then(repos => {
    reposContainer.innerHTML = '';
    repos.forEach(repo => {
      reposContainer.innerHTML += `
        <article class="repo-card">
          <h3>${repo.name}</h3>
          <p>${repo.description || 'Sin descripción'}</p>
          <div class="repo-info">
            Puntuacion ${repo.stargazers_count} |  ${repo.forks_count}
          </div>
          <a href="${repo.html_url}" target="_blank">Ver repositorio</a>
        </article>
      `;
    });
  })
  .catch(error => console.error('Error repos:', error));

fetch(`https://api.github.com/users/${GITHUB_USER}/followers?per_page=5`)
  .then(response => response.json())
  .then(followers => {
    followersContainer.innerHTML = '';
    followers.forEach(follower => {
      followersContainer.innerHTML += `
        <img 
          src="${follower.avatar_url}" 
          alt="${follower.login}" 
          title="${follower.login}"
          class="follower-avatar"
        >
      `;
    });
  })
  .catch(error => console.error('Error followers:', error));