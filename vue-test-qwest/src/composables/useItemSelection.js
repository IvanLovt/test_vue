import { ref } from "vue";
import { SELECTION_LIMITS, ERROR_MESSAGES } from "../constants/selection.js";

/**
 * Composable для управления выбором элементов
 * @param {Object} options - Опции конфигурации
 * @param {number} options.maxSelection - Максимальное количество выбранных элементов
 * @param {string} options.errorMessage - Сообщение об ошибке при превышении лимита
 * @returns {Object} Объект с методами и состоянием для работы с выбором
 */
export function useItemSelection(options = {}) {
  const { maxSelection = Infinity, errorMessage = "" } = options;
  const selectedItems = ref([]);

  /**
   * Проверяет, выбран ли элемент
   * @param {Object} item - Элемент для проверки
   * @returns {boolean}
   */
  const isItemSelected = (item) => {
    return selectedItems.value.some(
      (selectedItem) => selectedItem.id === item.id
    );
  };

  /**
   * Находит индекс элемента в массиве выбранных
   * @param {Object} item - Элемент для поиска
   * @returns {number}
   */
  const findSelectedIndex = (item) => {
    return selectedItems.value.findIndex(
      (selectedItem) => selectedItem.id === item.id
    );
  };

  /**
   * Добавляет элемент в выбранные
   * @param {Object} item - Элемент для добавления
   * @returns {boolean} Успешно ли добавлен элемент
   */
  const addItem = (item) => {
    if (selectedItems.value.length >= maxSelection) {
      if (errorMessage) {
        alert(errorMessage);
      }
      return false;
    }
    selectedItems.value.push(item);
    return true;
  };

  /**
   * Удаляет элемент из выбранных
   * @param {number} index - Индекс элемента для удаления
   */
  const removeItem = (index) => {
    selectedItems.value.splice(index, 1);
  };

  /**
   * Переключает выбор элемента
   * @param {Object} item - Элемент для переключения
   */
  const toggleItem = (item) => {
    const index = findSelectedIndex(item);
    if (index === -1) {
      addItem(item);
    } else {
      removeItem(index);
    }
  };

  /**
   * Очищает все выбранные элементы
   */
  const clearSelection = () => {
    selectedItems.value = [];
  };

  return {
    selectedItems,
    isItemSelected,
    toggleItem,
    clearSelection,
  };
}
