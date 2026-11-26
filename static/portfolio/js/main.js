const nav = document.querySelector('.navbar');
const backToTop = document.querySelector('#back-to-top');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
  backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelectorAll('#navLinks .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.querySelector('#navLinks');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

async function loadProjects() {
  const grid = document.querySelector('#project-grid');
  const username = grid.dataset.username;
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`);
    if (!response.ok) throw new Error('GitHub request failed');
    const repositories = (await response.json()).filter(repo => !repo.fork).slice(0, 6);
    if (!repositories.length) throw new Error('No public repositories found');
    grid.innerHTML = repositories.map(repo => `
      <div class="col-md-6 col-lg-4">
        <a class="project-card text-decoration-none text-reset h-100" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener">
          <div class="d-flex justify-content-between"><i class="bi bi-folder2-open repo-icon"></i><i class="bi bi-arrow-up-right"></i></div>
          <h3>${escapeHtml(repo.name.replaceAll('-', ' '))}</h3>
          <p>${escapeHtml(repo.description || 'A GitHub project by ' + username + '.')}</p>
          <div class="project-meta d-flex gap-3 flex-wrap">
            ${repo.language ? `<span><span class="language-dot"></span>${escapeHtml(repo.language)}</span>` : ''}
            <span><i class="bi bi-star me-1"></i>${repo.stargazers_count}</span>
            <span><i class="bi bi-diagram-2 me-1"></i>${repo.forks_count}</span>
          </div>
        </a>
      </div>`).join('');
  } catch (error) {
    grid.innerHTML = `<div class="col-12"><div class="journey-card text-center"><i class="bi bi-github fs-2 text-accent"></i><h3 class="mt-3">Projects are taking a coffee break</h3><p class="text-secondary">The live GitHub feed is unavailable right now. Visit the profile directly to see the latest work.</p><a class="btn btn-accent" href="https://github.com/${encodeURIComponent(username)}" target="_blank" rel="noopener">Open GitHub</a></div></div>`;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
}
loadProjects();
