<template>
  <header class="site-header">
    <div class="container header-inner">
      <router-link to="/" class="brand" aria-label="Vlad Crihan, home">
        <img class="brand-logo" :src="logoSrc" alt="" />
        <span class="brand-name">Vlad Crihan</span>
      </router-link>

      <nav class="nav" aria-label="Main">
        <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">Home</router-link>
        <router-link to="/projects" class="nav-link" :class="{ active: $route.path !== '/' }">Projects</router-link>
        <span class="nav-divider" aria-hidden="true"></span>
        <a
          v-for="social in socials"
          :key="social.label"
          :href="social.href"
          class="nav-icon"
          :aria-label="social.label"
          :title="social.label"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i :class="social.icon" aria-hidden="true"></i>
        </a>
      </nav>
    </div>
  </header>
</template>

<script>
import { socials } from "../content";

export default {
  name: "NavBar",
  data() {
    return {
      socials,
      logoSrc: `${process.env.BASE_URL}logo.svg`,
    };
  },
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: var(--header-height);
  background: rgba(9, 9, 11, 0.72);
  border-bottom: 1px solid var(--border);
  -webkit-backdrop-filter: saturate(160%) blur(14px);
  backdrop-filter: saturate(160%) blur(14px);
}

.header-inner {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  color: var(--text);
  text-decoration: none;
}

.brand-logo {
  display: block;
  height: 2.75rem;
  width: auto;
}

.brand-name {
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease, background 0.2s ease;
}

.nav-link:hover {
  color: var(--text);
}

.nav-link.active {
  color: var(--text);
  background: rgba(255, 255, 255, 0.07);
}

.nav-divider {
  width: 1px;
  height: 1.1rem;
  margin: 0 0.4rem;
  background: var(--border-strong);
}

.nav-icon {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  color: var(--text-muted);
  transition: color 0.2s ease, background 0.2s ease;
}

.nav-icon:hover {
  color: var(--text);
  background: rgba(255, 255, 255, 0.07);
}

.nav-icon i {
  font-size: 1rem;
}

@media (max-width: 480px) {
  .brand-name {
    display: none;
  }

  .nav-link {
    padding: 0.45rem 0.7rem;
  }
}
</style>
