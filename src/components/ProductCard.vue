<template>
  <a
    class="product-card"
    :href="product.url"
    target="_blank"
    rel="noopener noreferrer"
    :style="{
      '--tint': product.tint,
      '--cover-pos': product.coverPos || 'center 32%',
      '--cover-scale': product.coverScale || 1.04,
      '--cover-origin': product.coverOrigin || 'center center',
    }"
  >
    <div
      class="product-cover"
      :class="{ 'has-cover': product.cover }"
    >
      <img v-if="product.cover" class="product-cover-img" :src="product.cover" alt="" />
      <img v-if="product.watermark" class="product-watermark" :src="product.watermark" alt="" />
      <span
        v-if="product.logo || product.icon"
        class="product-icon"
        :class="{ 'is-logo': product.logo, 'is-logo-bare': product.logoBare }"
        aria-hidden="true"
      >
        <img v-if="product.logo" :src="product.logo" alt="" />
        <i v-else :class="product.icon"></i>
      </span>
      <span class="product-arrow" aria-hidden="true">
        <i class="pi pi-arrow-up-right"></i>
      </span>
      <div class="product-meta">
        <span class="product-domain">{{ product.domain }}</span>
        <span v-if="product.period" class="product-period">{{ product.period }}</span>
      </div>
    </div>
    <div class="product-body">
      <h3 class="product-name">{{ product.name }}</h3>
      <p class="product-desc">{{ product.description }}</p>
      <ul v-if="product.stack" class="product-stack">
        <li v-for="tech in product.stack" :key="tech">{{ tech }}</li>
      </ul>
      <p v-if="product.note" class="product-note">{{ product.note }}</p>
    </div>
  </a>
</template>

<script>
export default {
  name: "ProductCard",
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--bg-raised);
  color: var(--text);
  text-decoration: none;
  transition: border-color 0.25s ease, transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
}

.product-card:hover {
  border-color: rgba(var(--tint), 0.45);
  transform: translateY(-3px);
  box-shadow: 0 24px 48px -28px rgba(var(--tint), 0.55);
}

.product-cover {
  position: relative;
  height: 168px;
  overflow: hidden;
  border-bottom: 1px solid var(--border);
  background:
    radial-gradient(120% 140% at 0% 0%, rgba(var(--tint), 0.3), transparent 55%),
    linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px) 0 0 / 28px 28px,
    linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px) 0 0 / 28px 28px,
    var(--surface-strong);
  transition: background-color 0.3s ease;
}

.product-cover-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: var(--cover-pos, center 32%);
  transform-origin: var(--cover-origin, center center);
  transform: scale(var(--cover-scale, 1.04));
  transition: transform 0.5s var(--ease);
}

.product-watermark {
  position: absolute;
  right: -0.75rem;
  bottom: -1.5rem;
  z-index: 0;
  height: 155%;
  width: auto;
  opacity: 0.22;
  pointer-events: none;
  transition: transform 0.5s var(--ease), opacity 0.35s ease;
}

.product-card:hover .product-watermark {
  opacity: 0.32;
  transform: translate(-4px, -4px) scale(1.04);
}

.product-card:hover .product-cover-img {
  transform: scale(calc(var(--cover-scale, 1.04) * 1.05));
}

.product-cover.has-cover::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(180deg, rgba(9, 9, 11, 0.22) 0%, rgba(9, 9, 11, 0.04) 38%, rgba(9, 9, 11, 0.62) 72%, rgba(9, 9, 11, 0.9) 100%);
  pointer-events: none;
}

.product-cover.has-cover .product-icon,
.product-cover.has-cover .product-arrow,
.product-cover.has-cover .product-meta {
  z-index: 2;
}

.product-cover.has-cover .product-icon.is-logo {
  background: rgba(9, 9, 11, 0.55);
  border-color: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
}

.product-cover.has-cover .product-domain,
.product-cover.has-cover .product-period {
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.55);
}

.product-icon {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 12px;
  border: 1px solid rgba(var(--tint), 0.45);
  background: rgba(var(--tint), 0.16);
  color: rgb(var(--tint));
}

.product-icon i {
  font-size: 1.15rem;
}

.product-icon.is-logo {
  padding: 0;
  overflow: hidden;
  background: transparent;
  border-color: transparent;
}

.product-icon.is-logo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-icon.is-logo-bare,
.product-cover.has-cover .product-icon.is-logo-bare {
  overflow: visible;
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
}

.product-icon.is-logo-bare img {
  object-position: center 12%;
  transform: translateY(-0.28rem);
  filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.4));
}

.product-arrow {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  border: 1px solid var(--border-strong);
  background: rgba(9, 9, 11, 0.5);
  color: var(--text-muted);
  transition: color 0.2s ease, background 0.2s ease, transform 0.35s var(--ease);
}

.product-arrow i {
  font-size: 0.8rem;
}

.product-card:hover .product-arrow {
  color: var(--bg);
  background: var(--text);
  transform: translate(2px, -2px);
}

.product-meta {
  position: absolute;
  left: 1.25rem;
  right: 1.25rem;
  bottom: 1rem;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  font-family: var(--font-mono);
}

.product-domain {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.product-period {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--text-subtle);
}

.product-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.25rem 1.25rem 1.4rem;
}

.product-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.9rem;
  padding: 0;
  list-style: none;
}

.product-stack li {
  padding: 0.2rem 0.55rem;
  border: 1px solid rgba(var(--tint), 0.3);
  border-radius: 999px;
  background: rgba(var(--tint), 0.08);
  font-size: 0.75rem;
  font-weight: 500;
  color: rgb(var(--tint));
}

.product-name {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.015em;
}

.product-desc {
  margin-top: 0.4rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--text-muted);
}

.product-note {
  margin-top: auto;
  padding-top: 1rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  line-height: 1.5;
  color: var(--text-subtle);
}
</style>
