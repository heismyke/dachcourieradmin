export interface ApiResponse<T> {
  data: T
}

export interface ApiListMeta {
  page: number
  page_size: number
  total: number
}

export interface ApiListResponse<T> {
  data: T[]
  meta: ApiListMeta
}
