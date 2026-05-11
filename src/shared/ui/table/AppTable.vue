<script setup>
defineProps({
  columns: {
    type: Array,
    required: true,
  },
  rows: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <div class="c-table">
    <table class="c-table__element">
      <thead>
        <tr>
          <th v-for="column in columns" :key="column.key">
            {{ column.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.name">
          <td v-for="column in columns" :key="column.key">
            {{ row[column.key] }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style lang="scss" scoped>
.c-table {
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 1.4rem;
}

.c-table__element {
  width: 100%;
  border-collapse: collapse;
}

.c-table th,
.c-table td {
  padding: 1.2rem 1.4rem;
  text-align: left;
  border-bottom: 1px solid var(--color-border);
}
</style>
