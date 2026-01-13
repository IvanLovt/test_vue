<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => [],
  },
  title: {
    type: String,
    default: "Таблица",
  },
  isSelected: {
    type: Function,
    default: () => false,
  },
});

const emit = defineEmits(["item-select"]);

// Состояние сортировки: 'asc' - по возрастанию, 'desc' - по убыванию, null - без сортировки
const sortOrder = ref(null);

/**
 * Переключает сортировку: null -> 'asc' -> 'desc' -> null
 */
const toggleSort = () => {
  if (sortOrder.value === null) {
    sortOrder.value = "asc";
  } else if (sortOrder.value === "asc") {
    sortOrder.value = "desc";
  } else {
    sortOrder.value = null;
  }
};

/**
 * Отсортированные элементы
 */
const sortedItems = computed(() => {
  if (sortOrder.value === null) {
    return props.items;
  }

  const items = [...props.items];
  return items.sort((a, b) => {
    if (sortOrder.value === "asc") {
      return a.id - b.id;
    } else {
      return b.id - a.id;
    }
  });
});

/**
 * Обработчик клика по элементу
 * @param {Object} item - Выбранный элемент
 */
const handleItemClick = (item) => {
  emit("item-select", item);
};
</script>

<template>
  <div class="table-container">
    <div class="table-header">
      <h2 class="table-title">{{ title }}</h2>
      <button
        class="sort-button"
        @click="toggleSort"
        :class="{ active: sortOrder !== null }"
      >
        <span class="sort-icon">
          <span v-if="sortOrder === null" class="sort-default">⇅</span>
          <span v-else-if="sortOrder === 'asc'" class="sort-asc">↑</span>
          <span v-else class="sort-desc">↓</span>
        </span>
        <span class="sort-label">ID</span>
      </button>
    </div>
    <div class="grid-container">
      <div
        v-for="item in sortedItems"
        :key="item.id"
        class="grid-item"
        :class="{ selected: isSelected(item) }"
        @click="handleItemClick(item)"
      >
        <div class="item-id">ID: {{ item.id }}</div>
        <div class="item-name">{{ item.name }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../styles/index.scss" as *;

.table-container {
  margin-bottom: 15px;
  padding: $spacing-md;
  border: 2px solid $color-border-light;
  border-radius: $border-radius-lg;
  @include flex-container(column);
  height: 100%;
  min-height: 300px;
}

.table-header {
  @include flex-container(row, center, space-between);
  margin-bottom: $spacing-lg;
}

.table-title {
  font-size: $font-size-xl;
  font-weight: $font-weight-semibold;
  color: $color-text-primary;
  margin: 0;
}

.sort-button {
  @include flex-container(row, center, center, $spacing-xs);
  padding: $spacing-xs $spacing-sm;
  background: transparent;
  border: 1px solid $color-border;
  border-radius: $border-radius-sm;
  cursor: pointer;
  transition: all $transition-base;
  font-size: $font-size-sm;
  color: $color-text-secondary;

  &:hover {
    background: $color-primary-light;
    border-color: $color-primary;
    color: $color-primary;
  }

  &.active {
    background: $color-primary-light;
    border-color: $color-primary;
    color: $color-primary;
  }
}

.sort-icon {
  font-size: $font-size-base;
  line-height: 1;
}

.sort-label {
  font-weight: $font-weight-semibold;
  font-size: $font-size-xs;
}

.grid-container {
  @include grid-container($grid-columns-default, $spacing-lg);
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

.grid-item {
  @include card(40px, $border-radius-lg);
  @include flex-container(column, center, center, 5px);
  @include hover-lift;
  transition: border-color $transition-base;
  cursor: pointer;
  border: 2px solid transparent;

  &.selected {
    border-color: $color-primary;
    background: $color-primary-light;
  }
}

.item-id {
  font-size: $font-size-xs;
  color: $color-text-secondary;
  font-weight: $font-weight-normal;
}

.item-name {
  font-size: 18px;
  color: $color-text-primary;
  font-weight: $font-weight-bold;
  @include text-ellipsis;
}
</style>
