<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import ProjectFeature from '@/components/ProjectFeature.vue'
import { fiverrGigs, marqueeItems, projects, services, site, steps } from '@/data'

let observer: IntersectionObserver | null = null

onMounted(() => {
  const targets = document.querySelectorAll<HTMLElement>('.reveal')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!('IntersectionObserver' in window) || reduced) {
    targets.forEach((el) => el.classList.add('in'))
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          observer?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12 }
  )
  targets.forEach((el) => observer?.observe(el))
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="#top" aria-label="Back to top">
        <span class="brand-mark" aria-hidden="true">T</span>
        <span class="brand-name">{{ site.name }}</span>
        <span class="brand-role mono">{{ site.role }}</span>
      </a>
      <nav class="site-nav" aria-label="Primary">
        <a href="#work" class="mono">Work</a>
        <a href="#services" class="mono">Services</a>
        <a href="#process" class="mono">Process</a>
        <a href="#contact" class="mono">Contact</a>
        <span class="nav-availability mono">
          <span class="availability-dot" aria-hidden="true"></span>Available
        </span>
      </nav>
    </div>
  </header>

  <main id="top">
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow mono">
            <span class="eyebrow-mark" aria-hidden="true"></span>Portfolio — 2026 · Freelance
            available
          </p>
          <h1 class="hero-title">
            Frontend developer who <em>ships</em> — and fixes what <em>breaks</em>.
          </h1>
          <p class="hero-lead">
            Five years of production experience in Vue. I build admin dashboards, rescue legacy
            codebases and turn Figma files into fast, responsive interfaces — with clear, async,
            text-first communication.
          </p>
          <div class="hero-cta">
            <a class="btn btn-solid btn-lg" href="#work">See selected work <span aria-hidden="true">↓</span></a>
            <a class="btn btn-line btn-lg" href="#contact">Start a project <span aria-hidden="true">↗</span></a>
          </div>
          <dl class="hero-meta">
            <div>
              <dt class="mono">Based in</dt>
              <dd>China · UTC+8</dd>
            </div>
            <div>
              <dt class="mono">Reply time</dt>
              <dd>Within 24 hours</dd>
            </div>
            <div>
              <dt class="mono">Working style</dt>
              <dd>Async / text-first</dd>
            </div>
          </dl>
        </div>

        <div class="hero-stamp" aria-hidden="true">
          <svg class="stamp-ring" viewBox="0 0 200 200">
            <defs>
              <path
                id="stamp-circle"
                d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
              />
            </defs>
            <text>
              <textPath href="#stamp-circle" startOffset="0%">
                VUE SPECIALIST · FIVE YEARS · SHIPS FAST · FIXES BUGS ·
              </textPath>
            </text>
          </svg>
          <span class="stamp-center">5<span class="stamp-yrs">yrs</span></span>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <template v-for="copy in 2" :key="copy">
          <span v-for="item in marqueeItems" :key="`${copy}-${item}`" class="marquee-item mono">
            {{ item }} <i>✦</i>
          </span>
        </template>
      </div>
    </div>

    <section id="work" class="section work">
      <div class="container">
        <header class="section-head reveal">
          <span class="section-index mono">01 / WORK</span>
          <div>
            <h2 class="section-title">Selected <em>work</em></h2>
            <p class="section-note">
              Two demos, built end-to-end to show how I work — architecture, UI, edge cases and
              documentation.
            </p>
          </div>
        </header>

        <ProjectFeature
          v-for="(project, i) in projects"
          :key="project.title"
          :project="project"
          :index="i"
        />
      </div>
    </section>

    <section id="services" class="section services">
      <div class="container">
        <header class="section-head reveal">
          <span class="section-index mono">02 / SERVICES</span>
          <div>
            <h2 class="section-title">What I can <em>take off</em> your plate</h2>
            <p class="section-note">
              Fixed scope, fixed price, clear timeline. Pick a starting package — we adjust after
              I see the code.
            </p>
          </div>
        </header>

        <div class="service-list">
          <a v-for="s in services" :key="s.num" class="service-row reveal" href="#contact">
            <span class="service-num mono">{{ s.num }}</span>
            <div class="service-info">
              <h3>{{ s.name }}</h3>
              <p>{{ s.desc }}</p>
            </div>
            <span class="service-price mono">{{ s.price }}</span>
            <span class="service-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>

    <section id="process" class="section process">
      <div class="container">
        <header class="section-head reveal">
          <span class="section-index mono">03 / PROCESS</span>
          <div>
            <h2 class="section-title">Simple by <em>design</em></h2>
            <p class="section-note">
              No meetings to chase, no black-box deliveries. Everything happens in writing, at
              your pace.
            </p>
          </div>
        </header>

        <ol class="step-grid">
          <li v-for="step in steps" :key="step.num" class="step reveal">
            <span class="step-num">{{ step.num }}</span>
            <h3>{{ step.title }}</h3>
            <p>{{ step.body }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section id="contact" class="contact">
      <div class="container">
        <p class="eyebrow light mono reveal">
          <span class="eyebrow-mark" aria-hidden="true"></span>04 / Contact
        </p>
        <h2 class="contact-title reveal">
          Have a bug that won't die, or a UI that needs to <em>ship</em>?
        </h2>
        <p class="contact-lead reveal">
          Tell me what you need in a few sentences. You'll get a clear plan, a fixed quote and
          honest questions — within 24 hours.
        </p>
        <div class="contact-actions reveal">
          <a class="btn btn-accent btn-xl" :href="`mailto:${site.email}`">
            {{ site.email }} <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="fiverr-block reveal">
          <p class="fiverr-label mono">Prefer Fiverr? Book instantly:</p>
          <ul class="fiverr-gigs">
            <li v-for="gig in fiverrGigs" :key="gig.url">
              <a :href="gig.url" target="_blank" rel="noreferrer">
                <span class="gig-name">{{ gig.title }}</span>
                <span class="gig-price mono">{{ gig.price }} ↗</span>
              </a>
            </li>
          </ul>
        </div>

        <ul class="contact-links reveal">
          <li>
            <a :href="site.github" target="_blank" rel="noreferrer" class="mono">GitHub ↗</a>
          </li>
          <li v-if="site.upwork">
            <a :href="site.upwork" target="_blank" rel="noreferrer" class="mono">Upwork ↗</a>
          </li>
          <li v-if="site.fiverr">
            <a :href="site.fiverr" target="_blank" rel="noreferrer" class="mono">Fiverr ↗</a>
          </li>
        </ul>
        <footer class="site-footer mono">
          <span>© 2026 {{ site.name }} — Built with Vue 3 + Vite</span>
          <span>UTC+8 · replies within 24h</span>
        </footer>
      </div>
    </section>
  </main>
</template>
