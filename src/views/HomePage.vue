<template>
  <main class="home">
    <section class="hero container">
      <div class="hero-copy">
        <p class="eyebrow"><span class="pulse" aria-hidden="true"></span>{{ profile.title }}</p>
        <h1 class="hero-title">
          Hi, I'm Vlad.
          <span class="hero-title-soft">I test software and build it too.</span>
        </h1>
        <p class="lede hero-lede">
          Software Developer in Test with 5 years of banking test automation in JavaScript and Java,
          at Scotiabank and TD Bank. Since 2025 I've also been building and self-hosting full-stack apps,
          and testing them with Playwright and TypeScript.
        </p>
        <div class="hero-actions">
          <a :href="`mailto:${profile.email}`" class="btn btn-primary">
            <i class="pi pi-envelope" aria-hidden="true"></i>
            Email me
          </a>
          <router-link to="/projects" class="btn btn-secondary">
            View projects
            <i class="pi pi-arrow-right" aria-hidden="true"></i>
          </router-link>
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            class="btn btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i :class="social.icon" aria-hidden="true"></i>
            {{ social.label }}
          </a>
        </div>
      </div>

      <figure class="portrait">
        <img :src="imgPath" alt="Portrait of Vlad Crihan" />
        <figcaption class="portrait-tag">
          <span class="portrait-name">Vlad Crihan</span>
          <span class="portrait-place">
            <i class="pi pi-map-marker" aria-hidden="true"></i>
            {{ profile.location }}
          </span>
        </figcaption>
      </figure>
    </section>

    <section class="container" aria-label="At a glance">
      <div class="stats">
        <div v-for="stat in stats" :key="stat.label" class="stat">
          <span class="stat-value">{{ stat.value }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <section class="container home-section split" aria-labelledby="experience-heading">
      <div class="split-intro">
        <h2 id="experience-heading" class="section-title">Experience</h2>
        <p class="split-text">
          Five years of test automation in banking, from a co-op at TD to owning Scotiabank's daily end-to-end run.
        </p>
      </div>

      <div class="jobs">
        <article v-for="job in experience" :key="job.company" class="job">
          <header class="job-head">
            <span class="job-icon" aria-hidden="true">
              <i class="pi pi-building"></i>
            </span>
            <div class="job-title">
              <h3>{{ job.role }}</h3>
              <p class="job-org">
                <span class="job-company">{{ job.company }}</span>
                <template v-if="job.team"> · {{ job.team }}</template>
                · {{ job.location }}
              </p>
            </div>
            <span class="job-dates">{{ job.dates }}</span>
          </header>
          <ul class="job-points">
            <li v-for="point in job.highlights" :key="point" v-html="point"></li>
          </ul>
          <ul class="tags" aria-label="Tools">
            <li v-for="tool in job.tools" :key="tool">{{ tool }}</li>
          </ul>
        </article>

        <article class="job">
          <header class="job-head">
            <span class="job-icon" aria-hidden="true">
              <i class="pi pi-graduation-cap"></i>
            </span>
            <div class="job-title">
              <h3>{{ education.credential }}</h3>
              <p class="job-org">
                <span class="job-company">{{ education.school }}</span>
                · {{ education.location }}
              </p>
            </div>
            <span class="job-dates">{{ education.dates }}</span>
          </header>
          <p class="cert">
            <i class="pi pi-verified" aria-hidden="true"></i>
            {{ education.certification }}
          </p>
        </article>
      </div>
    </section>

    <section class="container home-section" aria-labelledby="work-heading">
      <div class="section-head">
        <h2 id="work-heading" class="section-title">Selected work</h2>
        <router-link to="/projects" class="see-all">
          All projects
          <i class="pi pi-arrow-right" aria-hidden="true"></i>
        </router-link>
      </div>
      <div class="work-grid">
        <ProductCard v-for="project in featured" :key="project.id" :product="project" />
      </div>
    </section>

    <section class="container home-section split" aria-labelledby="skills-heading">
      <div class="split-intro">
        <h2 id="skills-heading" class="section-title">Skills</h2>
        <p class="split-text">The tools I use to test, ship, and build.</p>
      </div>

      <div class="skills">
        <div v-for="group in skills" :key="group.group" class="skill-row">
          <h3 class="skill-group">{{ group.group }}</h3>
          <ul class="tags">
            <li v-for="item in group.items" :key="item">{{ item }}</li>
          </ul>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
import ProductCard from "../components/ProductCard.vue";
import { education, experience, featured, profile, skills, socials, stats } from "../content";

export default {
  name: "HomePage",
  components: {
    ProductCard,
  },
  data() {
    return {
      imgPath: require("../assets/headshot.png"),
      education,
      experience,
      featured,
      profile,
      skills,
      socials,
      stats,
    };
  },
};
</script>

<style scoped>
.home {
  padding-bottom: 5rem;
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  align-items: center;
  gap: 4rem;
  padding-top: 5.5rem;
  padding-bottom: 4rem;
}

.pulse {
  position: relative;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--accent);
}

.pulse::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--accent);
  animation: pulse 2.4s ease-out infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }
  100% {
    transform: scale(3);
    opacity: 0;
  }
}

.hero-title {
  margin-top: 1.25rem;
  font-size: clamp(2.75rem, 6vw, 4.5rem);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.045em;
}

.hero-title-soft {
  display: block;
  margin-top: 0.15em;
  background: linear-gradient(90deg, #a1a1aa 0%, #52525b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-lede {
  margin-top: 1.5rem;
  font-size: 1.125rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}

.portrait {
  position: relative;
  margin: 0;
}

.portrait::before {
  content: "";
  position: absolute;
  inset: 12% -8% -6% 8%;
  z-index: -1;
  border-radius: 32px;
  background: linear-gradient(140deg, rgba(45, 212, 191, 0.45), rgba(99, 102, 241, 0.35));
  filter: blur(48px);
  opacity: 0.55;
}

.portrait img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  object-position: 44% 30%;
  border-radius: 24px;
  border: 1px solid var(--border-strong);
}

.portrait-tag {
  position: absolute;
  left: 0.85rem;
  right: 0.85rem;
  bottom: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  background: rgba(9, 9, 11, 0.6);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.portrait-name {
  font-size: 0.875rem;
  font-weight: 600;
}

.portrait-place {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--accent);
}

.portrait-place i {
  font-size: 0.75rem;
}

.stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.6rem 1.5rem 1.6rem 0;
}

.stat + .stat {
  padding-left: 1.5rem;
  border-left: 1px solid var(--border);
}

.stat-value {
  font-size: 2rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.04em;
}

.stat-label {
  font-size: 0.875rem;
  line-height: 1.4;
  color: var(--text-muted);
}

.home-section {
  margin-top: 4.5rem;
}

.split {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: 3rem;
}

.split-intro {
  position: sticky;
  top: calc(var(--header-height) + 2rem);
}

.split-text {
  margin-top: 0.5rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--text-muted);
}

.jobs {
  display: grid;
  gap: 1rem;
}

.job {
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-raised);
}

.job-head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: 1rem;
}

.job-icon {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface-strong);
  color: var(--accent);
}

.job-icon i {
  font-size: 1rem;
}

.job-title h3 {
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.job-org {
  margin-top: 0.2rem;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.job-company {
  color: var(--text);
  font-weight: 500;
}

.job-dates {
  padding-top: 0.15rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text-subtle);
  white-space: nowrap;
}

.job-points {
  display: grid;
  gap: 0.65rem;
  margin-top: 1.25rem;
  padding: 0;
  list-style: none;
}

.job-points li {
  position: relative;
  padding-left: 1.25rem;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--text-muted);
}

.job-points li::before {
  content: "";
  position: absolute;
  left: 0.2rem;
  top: 0.7em;
  width: 0.4rem;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
}

.job-points a {
  color: var(--text);
  text-decoration: underline;
  text-underline-offset: 0.15em;
  text-decoration-color: rgba(94, 234, 212, 0.55);
}

.job-points a:hover {
  color: var(--accent);
  text-decoration-color: var(--accent);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0;
  list-style: none;
}

.job .tags {
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
}

.tags li {
  padding: 0.25rem 0.6rem;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: var(--surface-strong);
  font-size: 0.78rem;
  font-weight: 500;
  color: #d4d4d8;
}

.cert {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.1rem;
  padding: 0.4rem 0.75rem;
  border: 1px solid rgba(94, 234, 212, 0.25);
  border-radius: 999px;
  background: var(--accent-soft);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--accent);
}

.cert i {
  font-size: 0.8rem;
}

.see-all {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.875rem;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.see-all i {
  font-size: 0.75rem;
  transition: transform 0.2s var(--ease);
}

.see-all:hover {
  color: var(--text);
}

.see-all:hover i {
  transform: translateX(3px);
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.skills {
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-raised);
  overflow: hidden;
}

.skill-row {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  align-items: start;
  gap: 1rem;
  padding: 1.15rem 1.5rem;
}

.skill-row + .skill-row {
  border-top: 1px solid var(--border);
}

.skill-group {
  padding-top: 0.3rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-subtle);
}

@media (max-width: 1000px) {
  .work-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 2.5rem;
    padding-top: 3rem;
    padding-bottom: 3rem;
  }

  .portrait {
    order: -1;
    width: 132px;
  }

  .portrait img {
    aspect-ratio: 1;
    border-radius: 28px;
  }

  .portrait-tag {
    display: none;
  }

  .stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .stat:nth-child(3) {
    padding-left: 0;
    border-left: 0;
  }

  .stat:nth-child(n + 3) {
    border-top: 1px solid var(--border);
  }

  .split {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .split-intro {
    position: static;
  }
}

@media (max-width: 640px) {
  .home {
    padding-bottom: 3.5rem;
  }

  .hero {
    gap: 1.75rem;
    padding-top: 2.25rem;
    padding-bottom: 2.5rem;
  }

  .portrait {
    width: 104px;
  }

  .portrait img {
    border-radius: 24px;
  }

  .hero-title {
    font-size: 2.6rem;
  }

  .hero-lede {
    font-size: 1rem;
  }

  .hero-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 1.75rem;
  }

  .stat {
    padding: 1.15rem 1rem 1.15rem 0;
  }

  .stat + .stat {
    padding-left: 1rem;
  }

  .stat:nth-child(3) {
    padding-left: 0;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .stat-label {
    font-size: 0.8125rem;
  }

  .home-section {
    margin-top: 3rem;
  }

  .work-grid {
    grid-template-columns: 1fr;
  }

  .job {
    padding: 1.15rem;
  }

  .job-head {
    grid-template-columns: auto minmax(0, 1fr);
    gap: 0.85rem;
  }

  .job-dates {
    grid-column: 2;
    margin-top: -0.6rem;
    padding-top: 0;
  }

  .job-points li {
    font-size: 0.9rem;
  }

  .skill-row {
    grid-template-columns: 1fr;
    gap: 0.6rem;
    padding: 1rem 1.15rem;
  }

  .skill-group {
    padding-top: 0;
  }
}
</style>
