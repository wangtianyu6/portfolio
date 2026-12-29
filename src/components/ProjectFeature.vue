<script setup lang="ts">
import type { Project } from '@/data'

defineProps<{ project: Project; index: number }>()
</script>

<template>
  <article class="project reveal" :class="{ reverse: index % 2 === 1 }">
    <figure class="project-media">
      <div class="project-frame" :class="{ 'is-portrait': project.portrait }">
        <img :src="project.image" :alt="project.imageAlt" loading="lazy" />
      </div>
      <figcaption class="mono">{{ project.caption }}</figcaption>
    </figure>

    <div class="project-body">
      <p class="kicker mono">
        <span class="kicker-num">{{ project.index }}</span>{{ project.kicker }}
      </p>
      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-desc">{{ project.description }}</p>

      <ul class="project-points">
        <li v-for="point in project.highlights" :key="point">{{ point }}</li>
      </ul>

      <ul class="tags">
        <li v-for="tag in project.tags" :key="tag" class="mono">{{ tag }}</li>
      </ul>

      <div class="project-links">
        <a
          v-for="link in project.links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noreferrer"
          class="btn"
          :class="link.primary ? 'btn-solid' : 'btn-line'"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </article>
</template>
