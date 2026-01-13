<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
  title: {
    type: String,
    required: true,
  },
  counter: {
    type: String,
    default: "",
  },
  emptyMessage: {
    type: String,
    default: "Нет выбранных элементов",
  },
});
</script>

<template>
  <div class="selected-block">
    <h3 class="selected-title">
      {{ title }}
      <span v-if="counter" class="counter">{{ counter }}</span>
    </h3>
    <div class="selected-items">
      <div v-for="item in items" :key="item.id" class="selected-item">
        <span class="selected-item-id">ID: {{ item.id }}</span>
        <span class="selected-item-name">{{ item.name }}</span>
      </div>
      <div v-if="items.length === 0" class="empty-message">
        {{ emptyMessage }}
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../styles/index.scss" as *;

.selected-block {
  flex: 1;
  @include flex-container(column);
  @include card($spacing-xl, $border-radius-md);
}

.selected-title {
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $color-text-primary;
  margin: 0 0 $spacing-md 0;
  padding-bottom: 0.75rem;
  border-bottom: 2px solid $color-primary;
  @include flex-container(row, center, space-between);
}

.counter {
  font-size: $font-size-base;
  font-weight: $font-weight-normal;
  color: $color-primary;
  background: $color-primary-light;
  padding: $spacing-xs 0.75rem;
  border-radius: $border-radius-lg;
}

.selected-items {
  @include grid-container($grid-columns-default, $spacing-xl);
  flex: 1;

  @include respond-to(md) {
    grid-template-columns: repeat($grid-columns-md, 1fr);
  }

  @include respond-to(sm) {
    grid-template-columns: repeat($grid-columns-sm, 1fr);
  }

  @include respond-to(xs) {
    grid-template-columns: repeat($grid-columns-xs, 1fr);
  }
}

.selected-item {
  @include flex-container(column, center, center, 2px);
  @include card(27px, $border-radius-lg);
  text-align: center;
}

.selected-item-id {
  font-size: $font-size-xs;
  color: $color-text-secondary;
  font-weight: $font-weight-normal;
}

.selected-item-name {
  font-size: 18px;
  color: $color-text-primary;
  font-weight: $font-weight-bold;
  @include text-ellipsis;
}

.empty-message {
  text-align: center;
  color: $color-text-muted;
  font-style: italic;
  padding: $spacing-md;
  grid-column: 1 / -1;
}
</style>
