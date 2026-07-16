export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error
    return {
      status: error.response.status,
      message: error.response.data?.message || 'An error occurred',
      errors: error.response.data?.errors || [],
    };
  } else if (error.request) {
    // Request made but no response
    return {
      status: 0,
      message: 'Network error. Please check your connection.',
      errors: [],
    };
  } else {
    // Something else
    return {
      status: 500,
      message: error.message || 'An unexpected error occurred',
      errors: [],
    };
  }
};

export const getErrorMessage = (error) => {
  const handled = handleApiError(error);
  return handled.message;
};

export const getFieldErrors = (error) => {
  const handled = handleApiError(error);
  return handled.errors;
};