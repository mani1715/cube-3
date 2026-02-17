import { useState, useCallback } from 'react';
import { isRequired, isValidEmail, isValidPhone, hasMinLength, hasMaxLength, ERROR_MESSAGES } from '@/utils/validation';

/**
 * Custom hook for form validation
 * Usage:
 * const { values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting } = useFormValidation(
 *   initialValues,
 *   validationRules,
 *   onSubmit
 * );
 */
export function useFormValidation(initialValues, validationRules, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Validate a single field
  const validateField = useCallback((name, value) => {
    const rules = validationRules[name];
    if (!rules) return null;

    // Required validation
    if (rules.required && !isRequired(value)) {
      return ERROR_MESSAGES.required;
    }

    // Skip other validations if field is empty and not required
    if (!isRequired(value)) return null;

    // Email validation
    if (rules.email && !isValidEmail(value)) {
      return ERROR_MESSAGES.email;
    }

    // Phone validation
    if (rules.phone && !isValidPhone(value)) {
      return ERROR_MESSAGES.phone;
    }

    // Min length validation
    if (rules.minLength && !hasMinLength(value, rules.minLength)) {
      return ERROR_MESSAGES.minLength(rules.minLength);
    }

    // Max length validation
    if (rules.maxLength && !hasMaxLength(value, rules.maxLength)) {
      return ERROR_MESSAGES.maxLength(rules.maxLength);
    }

    // Custom validation
    if (rules.custom) {
      const customError = rules.custom(value, values);
      if (customError) return customError;
    }

    return null;
  }, [validationRules, values]);

  // Validate all fields
  const validateForm = useCallback(() => {
    const newErrors = {};
    Object.keys(validationRules).forEach((name) => {
      const error = validateField(name, values[name] || '');
      if (error) {
        newErrors[name] = error;
      }
    });
    return newErrors;
  }, [validateField, validationRules, values]);

  // Handle input change
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    
    // Clear submit messages on change
    setSubmitError(null);
    setSubmitSuccess(false);

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [touched, validateField]);

  // Handle input blur
  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    
    // Validate on blur
    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  }, [validateField]);

  // Handle form submit
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(validationRules).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Validate all fields
    const newErrors = validateForm();
    setErrors(newErrors);

    // If there are errors, don't submit
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // Submit the form
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      await onSubmit(values);
      setSubmitSuccess(true);
      // Reset form after successful submission
      setValues(initialValues);
      setTouched({});
      setErrors({});
    } catch (error) {
      setSubmitError(error.message || 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [validationRules, validateForm, onSubmit, values, initialValues]);

  // Reset form
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setSubmitSuccess(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setValues,
  };
}
