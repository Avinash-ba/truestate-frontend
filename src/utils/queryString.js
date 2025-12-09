export function buildQueryParams(search, filters, sort, pagination) {
  const params = {
    search: search || "",
    sortBy: sort.sortBy,
    sortOrder: sort.sortOrder,
    page: pagination.page,
    pageSize: pagination.pageSize
  };

  const listFields = ["regions", "genders", "productCategories", "tags", "paymentMethods"];

  listFields.forEach(field => {
    if (filters[field] && filters[field].length) {
      params[field] = filters[field].join(",");
    }
  });

  if (filters.minAge) params.minAge = filters.minAge;
  if (filters.maxAge) params.maxAge = filters.maxAge;
  if (filters.startDate) params.startDate = filters.startDate;
  if (filters.endDate) params.endDate = filters.endDate;

  return params;
}
