<template>
  <div class="c-logo">
    <span class="c-logo__mark">V</span>
    <span class="c-logo__text">VueLab</span>
  </div>
</template>

<style lang="scss" scoped>
.c-logo {
  display: inline-flex;
  align-items: center;
  gap: 1.2rem;
}

.c-logo__mark {
  display: inline-grid;
  place-items: center;
  width: 3.6rem;
  height: 3.6rem;
  border-radius: 1.2rem;
  color: #0b1220;
  font-weight: 800;
  background: linear-gradient(135deg, var(--color-primary), #7de2b8);
  box-shadow: 0 1rem 2rem rgba(66, 184, 131, 0.25);
}

.c-logo__text {
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--color-heading);
}
</style>
