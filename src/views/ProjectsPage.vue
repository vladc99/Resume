<template>
  <main class="page container">
    <header class="page-head">
      <p class="eyebrow">Projects</p>
      <h1 class="page-title">Things I've built</h1>
      <p class="lede">
        A Playwright test suite, two full-stack apps I build and self-host, earlier products,
        and a handful of small games I made for fun.
      </p>
    </header>

    <section class="group" aria-labelledby="featured-heading">
      <div class="section-head">
        <h2 id="featured-heading" class="section-title">Testing &amp; full-stack</h2>
        <span class="section-meta">2025 – present</span>
      </div>
      <div class="featured-grid">
        <ProductCard v-for="project in featured" :key="project.id" :product="project" />
      </div>
    </section>

    <section class="group" aria-labelledby="products-heading">
      <div class="section-head">
        <h2 id="products-heading" class="section-title">More products</h2>
        <span class="section-meta">{{ products.length }} live</span>
      </div>
      <div class="product-grid">
        <ProductCard v-for="product in products" :key="product.id" :product="product" />
      </div>
    </section>

    <section class="group" aria-labelledby="experiments-heading">
      <div class="section-head">
        <h2 id="experiments-heading" class="section-title">Games &amp; experiments</h2>
        <span class="section-meta">{{ experiments.length }} projects</span>
      </div>
      <div class="experiment-grid">
        <router-link
          v-for="project in experiments"
          :key="project.id"
          :to="project.url"
          class="experiment-card"
        >
          <div class="experiment-top">
            <span class="experiment-icon" aria-hidden="true">
              <i :class="project.icon"></i>
            </span>
            <i class="pi pi-arrow-right experiment-arrow" aria-hidden="true"></i>
          </div>
          <h3 class="experiment-name">{{ project.name }}</h3>
          <p class="experiment-desc">{{ project.description }}</p>
          <span v-if="project.note" class="experiment-note">
            <i class="pi pi-info-circle" aria-hidden="true"></i>
            {{ project.note }}
          </span>
        </router-link>
      </div>
    </section>
  </main>
</template>

<script>
import ProductCard from "../components/ProductCard.vue";
import { experiments, featured, products } from "../content";

export default {
  name: "ProjectsPage",
  components: {
    ProductCard,
  },
  data() {
    return {
      featured,
      products,
      experiments,
    };
  },
};
</script>

<style scoped>
.group + .group {
  margin-top: 3.5rem;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.experiment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.experiment-card {
  display: flex;
  flex-direction: column;
  min-height: 200px;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-raised);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.25s ease, background 0.25s ease, transform 0.35s var(--ease);
}

.experiment-card:hover {
  border-color: var(--border-strong);
  background: #151518;
  transform: translateY(-3px);
}

.experiment-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.25rem;
}

.experiment-icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 11px;
  border: 1px solid var(--border);
  background: var(--surface-strong);
  color: var(--accent);
  transition: border-color 0.25s ease, background 0.25s ease;
}

.experiment-card:hover .experiment-icon {
  border-color: rgba(94, 234, 212, 0.35);
  background: var(--accent-soft);
}

.experiment-icon i {
  font-size: 1rem;
}

.experiment-arrow {
  font-size: 0.8rem;
  color: var(--text-subtle);
  transition: color 0.2s ease, transform 0.3s var(--ease);
}

.experiment-card:hover .experiment-arrow {
  color: var(--text);
  transform: translateX(3px);
}

.experiment-name {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.experiment-desc {
  margin-top: 0.4rem;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-muted);
}

.experiment-note {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: auto;
  padding-top: 1rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-subtle);
}

.experiment-note i {
  font-size: 0.75rem;
}

@media (max-width: 1000px) {
  .featured-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .experiment-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .group + .group {
    margin-top: 2.5rem;
  }

  .featured-grid,
  .product-grid,
  .experiment-grid {
    grid-template-columns: 1fr;
  }

  .experiment-card {
    min-height: 0;
  }
}
</style>
