import { ref, onMounted } from "vue";
import data from "../db/main.json";

/**
 * Composable для загрузки данных из JSON
 * @returns {Object} Объект с загруженными данными
 */
export function useDataLoader() {
  const products = ref([]);
  const items = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  /**
   * Загружает данные из JSON файла
   */
  const loadData = () => {
    try {
      isLoading.value = true;
      error.value = null;

      products.value = data.products || [];
      items.value = data.items || [];
    } catch (err) {
      error.value = err.message;
      console.error("Ошибка загрузки данных:", err);
    } finally {
      isLoading.value = false;
    }
  };

  onMounted(() => {
    loadData();
  });

  return {
    products,
    items,
    isLoading,
    error,
    loadData,
  };
}
