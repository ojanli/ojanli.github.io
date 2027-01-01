<script setup>
const projects = [
  {
    number: '01',
    name: 'TMS',
    description: 'Task Management System',
    status: 'Web App',
    to: '/tms',
  },
  {
    number: '02',
    name: 'MyLife',
    description: 'Personal Growth Dashboard',
    status: 'Coming soon',
    to: '/mylife',
  },
]
</script>

<template>
  <main class="landing-page">
    <div class="landing-shell">
      <header class="landing-header">
        <RouterLink class="brand" to="/" aria-label="OJANLI home">OJANLI</RouterLink>
        <nav aria-label="Main navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <section id="about" class="hero" aria-labelledby="hero-title">
        <p class="eyebrow">A PERSONAL WORKSPACE</p>
        <h1 id="hero-title">A collection of things I build.</h1>
        <p class="hero-copy">
          Small projects, thoughtful experiments, and tools made along the way.
        </p>
      </section>

      <section id="projects" class="projects" aria-labelledby="projects-title">
        <div class="section-heading">
          <h2 id="projects-title">Projects</h2>
          <span>Selected work</span>
        </div>

        <div class="project-grid">
          <RouterLink
            v-for="project in projects"
            :key="project.name"
            class="project-card"
            :to="project.to"
          >
            <div class="card-topline">
              <span class="project-number">PROJECT {{ project.number }}</span>
              <span class="project-status">{{ project.status }}</span>
            </div>
            <div class="card-content">
              <h3>{{ project.name }}</h3>
              <p>{{ project.description }}</p>
            </div>
            <span class="card-arrow" aria-hidden="true">↗</span>
          </RouterLink>

          <article class="project-card project-card-muted">
            <div class="card-topline">
              <span class="project-number">PROJECT 03</span>
              <span class="project-status">Coming soon</span>
            </div>
            <div class="card-content">
              <h3>More coming</h3>
              <p>There’s always something new taking shape.</p>
            </div>
          </article>
        </div>
      </section>

      <footer class="landing-footer">
        <span>OJANLI</span>
        <span>Made with care.</span>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.landing-page {
  min-height: 100vh;
  background: #f7f5ef;
  color: #292c23;
  font-family: Inter, 'Segoe UI', Tahoma, sans-serif;
}

.landing-shell {
  width: min(100% - 48px, 1080px);
  margin: 0 auto;
}

.landing-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 88px;
  border-bottom: 1px solid #e5e2d8;
}

.brand {
  color: #292c23;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-decoration: none;
}

.landing-header nav {
  display: flex;
  gap: 28px;
}

.landing-header nav a {
  color: #66685e;
  font-size: 13px;
  text-decoration: none;
}

.landing-header nav a:hover,
.landing-header nav a:focus-visible {
  color: #68734e;
}

.hero {
  max-width: 650px;
  padding: clamp(76px, 13vw, 150px) 0 clamp(72px, 10vw, 112px);
}

.eyebrow,
.project-number {
  color: #777a6d;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.13em;
}

.hero h1 {
  max-width: 610px;
  margin: 20px 0 16px;
  font-size: clamp(42px, 7vw, 76px);
  font-weight: 500;
  letter-spacing: -0.055em;
  line-height: 1.04;
}

.hero-copy {
  max-width: 450px;
  margin: 0;
  color: #74766c;
  font-size: 16px;
  line-height: 1.7;
}

.section-heading {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 18px;
}

.section-heading h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 500;
}

.section-heading span {
  color: #85867c;
  font-size: 12px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.project-card {
  position: relative;
  display: flex;
  min-height: 218px;
  flex-direction: column;
  justify-content: space-between;
  padding: 22px;
  border: 1px solid #e5e2d8;
  border-radius: 8px;
  background: #fbfaf6;
  color: inherit;
  text-decoration: none;
  transition:
    border-color 160ms ease,
    transform 160ms ease;
}

a.project-card:hover,
a.project-card:focus-visible {
  transform: translateY(-3px);
  border-color: #9da487;
  outline: none;
}

.card-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.project-status {
  color: #74766c;
  font-size: 11px;
}

.card-content h3 {
  margin: 0 0 7px;
  font-size: 23px;
  font-weight: 500;
}

.card-content p {
  margin: 0;
  color: #74766c;
  font-size: 13px;
  line-height: 1.5;
}

.card-arrow {
  position: absolute;
  right: 22px;
  bottom: 20px;
  color: #68734e;
  font-size: 18px;
}

.project-card-muted {
  background: #f3f1e9;
  color: #64665c;
}

.project-card-muted .card-content h3 {
  color: #56584e;
}

.landing-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 80px;
  padding: 20px 0 28px;
  border-top: 1px solid #e5e2d8;
  color: #85867c;
  font-size: 11px;
}

@media (max-width: 700px) {
  .landing-shell {
    width: min(100% - 36px, 540px);
  }

  .landing-header {
    min-height: 72px;
  }

  .project-grid {
    grid-template-columns: 1fr;
  }

  .project-card {
    min-height: 182px;
  }

  .landing-footer {
    margin-top: 56px;
  }
}
</style>
