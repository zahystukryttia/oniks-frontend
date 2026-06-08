type TStrapiPaginationMeta = {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
};

type TStrapiCollectionResponse<T> = {
  data: T[];
  meta: { pagination: TStrapiPaginationMeta };
};

type TStrapiSingleResponse<T> = {
  data: T;
  meta: Record<string, never>;
};

export type { TStrapiPaginationMeta, TStrapiCollectionResponse, TStrapiSingleResponse };
