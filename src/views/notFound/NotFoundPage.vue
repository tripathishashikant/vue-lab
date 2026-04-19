<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="p-not-found">
    <p class="p-not-found__eyebrow">404</p>
    <h1>That lesson page does not exist yet.</h1>
    <p>
      Head back to the dashboard or open the styleguide while the library grows.
    </p>
    <div class="p-not-found__actions">
      <RouterLink class="c-link-button" to="/">Dashboard</RouterLink>
      <RouterLink class="c-link-button c-link-button--ghost" to="/styleguide"
        >Styleguide</RouterLink
      >
    </div>
  </div>
</template>
