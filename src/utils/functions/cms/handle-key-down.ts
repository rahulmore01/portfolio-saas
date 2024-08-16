// utils/handleKeyDown.ts
import React from "react";

/**
 * Handles key down events for adding items to a list (e.g., tags).
 *
 * @param e - The keyboard event.
 * @param fieldName - The name of the form field to update.
 * @param items - The current list of items.
 * @param setItems - State setter function for the items list.
 * @param form - The form object with a method to set field values.
 * @param inputValue - The current value of the input field.
 * @param setInputValue - State setter function for the input value.
 */
export const handleKeyDown = (
  e: React.KeyboardEvent<HTMLInputElement>,
  fieldName: string,
  items: string[],
  setItems: React.Dispatch<React.SetStateAction<string[]>>,
  form: any,
  inputValue: string,
  setInputValue: React.Dispatch<React.SetStateAction<string>>
) => {
  if (e.key === "Enter" && inputValue.trim()) {
    e.preventDefault(); // Prevent form submission on Enter key
    const newItem = inputValue.trim();
    if (newItem) {
      const updatedItems = [...items, newItem];
      setItems(updatedItems);
      form.setValue(fieldName, updatedItems); // Update the specified form field
    }
    setInputValue("");
  }
};
