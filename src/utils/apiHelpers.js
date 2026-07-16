export const buildQueryParams = (params) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, value);
    }
  });
  return query.toString();
};

export const getPaginationParams = (page = 1, limit = 12) => {
  return { page, limit };
};

export const getSortParams = (sort) => {
  const sortMap = {
    newest: 'createdAt',
    price_asc: 'price_asc',
    price_desc: 'price_desc',
    rating: 'rating',
    bestseller: 'soldCount',
  };
  return sortMap[sort] || 'createdAt';
};