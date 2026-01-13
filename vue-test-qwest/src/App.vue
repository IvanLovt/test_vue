<script setup>
import { computed } from "vue";
import DataTable from "./components/DataTable.vue";
import SelectedItemsBlock from "./components/SelectedItemsBlock.vue";
import { useDataLoader } from "./composables/useDataLoader.js";
import { useItemSelection } from "./composables/useItemSelection.js";
import {
  SELECTION_LIMITS,
  ERROR_MESSAGES,
  EMPTY_STATE_MESSAGE,
} from "./constants/selection.js";

// Загрузка данных
const { products, items } = useDataLoader();

// Управление выбором для products (максимум 6 элементов)
const {
  selectedItems: selectedProducts,
  isItemSelected: isProductSelected,
  toggleItem: toggleProduct,
} = useItemSelection({
  maxSelection: SELECTION_LIMITS.PRODUCTS_MAX,
  errorMessage: ERROR_MESSAGES.PRODUCTS_LIMIT_EXCEEDED,
});

// Управление выбором для items (только 1 элемент)
const {
  selectedItems: selectedItems,
  isItemSelected: isItemSelected,
  toggleItem: toggleItem,
} = useItemSelection({
  maxSelection: SELECTION_LIMITS.ITEMS_MAX,
  errorMessage: ERROR_MESSAGES.ITEMS_LIMIT_EXCEEDED,
});

// Обработчики выбора элементов
const handleProductSelect = (item) => {
  toggleProduct(item);
};

const handleItemSelect = (item) => {
  toggleItem(item);
};

// Вычисляемые свойства для счетчика
const productsCounter = computed(() => {
  return `(${selectedProducts.value.length}/${SELECTION_LIMITS.PRODUCTS_MAX})`;
});
</script>

<template>
  <div class="app">
    <header>
      <h1>тестовое задание на Vue разработчика</h1>
    </header>

    <!-- Блоки выбранных элементов -->
    <div class="selected-blocks">
      <SelectedItemsBlock
        :items="selectedProducts"
        title="Выбранные слева"
        :counter="productsCounter"
        :empty-message="EMPTY_STATE_MESSAGE"
      />
      <SelectedItemsBlock
        :items="selectedItems"
        title="Выбранные справа"
        :empty-message="EMPTY_STATE_MESSAGE"
      />
    </div>

    <main>
      <div class="tables-wrapper">
        <DataTable
          :items="products"
          title="Лево"
          :is-selected="isProductSelected"
          @item-select="handleProductSelect"
        />
        <DataTable
          :items="items"
          title="Право"
          :is-selected="isItemSelected"
          @item-select="handleItemSelect"
        />
      </div>
    </main>
  </div>
</template>

<style lang="scss" scoped>
@use "./styles/index.scss" as *;

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: $spacing-xl;
  display: flex;
  flex-direction: column;
}

header {
  text-align: center;
  margin-bottom: $spacing-xl;

  h1 {
    font-size: $font-size-2xl;
    color: $color-text-primary;
    margin: 0;
  }
}

.selected-blocks {
  @include flex-container(row, center, center, 50px);
  margin-bottom: $spacing-2xl;

  @include respond-to(sm) {
    flex-direction: column;
  }
}

.tables-wrapper {
  @include flex-container(column, center, center, $spacing-3xl);

  @include respond-to(lg) {
    flex-direction: row;
    align-items: stretch;
    gap: $spacing-xl;

    > * {
      flex: 1;
      @include flex-container(column);
    }
  }
}

main {
  width: 100%;
}
</style>
