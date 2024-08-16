export const handleRemoveTag = (
  tags: string[],
  setTags: React.Dispatch<React.SetStateAction<string[]>>,
  form: any, // Adjust type according to your form handling
  index: number
) => {
  const updatedTags = tags.filter((_, i) => i !== index);
  setTags(updatedTags);
  form.setValue("tags", updatedTags); // Update form's tags field
};
