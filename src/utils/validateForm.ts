import { FormValues } from 'interfaces/property';

export const validateForm = (FormValues: FormValues) => {
  const errors: { message: string } = { message: '' };

  let hasError = false;

  Object.keys(FormValues).forEach(key => {
    switch (key) {
      case 'title':
        if (!FormValues.title) {
          errors.message = 'Title is required';
          hasError = true;
        }
        break;
      case 'description':
        if (!FormValues.description) {
          errors.message = 'Description is required';
          hasError = true;
        }
        break;
      case 'propertyType':
        if (!FormValues.propertyType) {
          errors.message = 'Property Type is required';
          hasError = true;
        }
        break;
      case 'location':
        if (!FormValues.location) {
          errors.message = 'Location is required';
          hasError = true;
        }
        break;
      case 'price':
        if (!FormValues.price) {
          errors.message = 'Price is required';
          hasError = true;
        }
        break;
      default:
        hasError = false;
    }
  });
  return { hasError, errors };
};

export const hasChanged = (
  initialValues: FormValues,
  currentValues: FormValues
) => {
  const initialValuesArray = Object.values(initialValues);
  const currentValuesArray = Object.values(currentValues);
  for (let i = 0; i < initialValuesArray.length; i++) {
    if (initialValuesArray[i] !== currentValuesArray[i]) {
      return true;
    }
  }
  return false;
};
