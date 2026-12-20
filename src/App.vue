<template>
  <div class="app-shell">
    <NavBar />
    <router-view class="app-main" />
    <footer class="site-footer">
      <div class="container footer-inner">
        <span>© {{ year }} Vlad Crihan</span>
        <nav class="footer-links" aria-label="Contact">
          <a :href="`mailto:${email}`">Email</a>
          <a
            v-for="social in socials"
            :key="social.label"
            :href="social.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ social.label }}
          </a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script>
import NavBar from "./components/NavBar.vue";
import { profile, socials } from "./content";

export default {
  name: "App",
  components: {
    NavBar,
  },
  data() {
    return {
      email: profile.email,
      socials,
      year: new Date().getFullYear(),
    };
  },
};
</script>

<style>
.app-shell {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  overflow-x: clip;
}

.app-main {
  flex: 1;
}

.site-footer {
  border-top: 1px solid var(--border);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-block: 1.5rem;
  font-size: 0.8125rem;
  color: var(--text-subtle);
}

.footer-links {
  display: flex;
  gap: 1.25rem;
}

.footer-links a {
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-links a:hover {
  color: var(--text);
}
</style>
