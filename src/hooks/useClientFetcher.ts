import { api } from "@/services/api";
import type {
  ApiErrorResponse,
  FetchResponse,
  Page,
  Slice,
} from "@/types/Types";
import {
  keepPreviousData,
  useInfiniteQuery,
  useQuery,
  type UndefinedInitialDataOptions,
} from "@tanstack/react-query";

type FetchMappingParams<T> = {
  uri: string;
  params?: Record<string, unknown>;
  queryKey: ReadonlyArray<unknown>;
  options?: Omit<
    UndefinedInitialDataOptions<FetchResponse<T>, ApiErrorResponse>,
    "queryKey" | "queryFn"
  >;
};

export function useFetchMapping<T>(paramArgs: FetchMappingParams<T>) {
  const { uri, queryKey, params, options } = paramArgs;
  return useQuery<FetchResponse<T>, ApiErrorResponse>({
    queryKey: [...queryKey],
    queryFn: async () => {
      const { data, status } = await api.get<T>(uri, { ...params });
      return { data, status };
    },
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 3,
    ...options,
  });
}

type PageFetchMappingParams<T, R = T> = {
  uri: string;
  params?: Record<string, unknown>;
  queryKey: ReadonlyArray<unknown>;
  options?: Omit<
    UndefinedInitialDataOptions<Page<T>, ApiErrorResponse>,
    "queryKey" | "queryFn"
  >;
  select?: (data: Page<T>) => Page<R>;
};

export function usePageFetchMapping<T, R = T>({
  uri,
  params,
  queryKey,
  select, 
  options
}: PageFetchMappingParams<T, R>) {
  return useQuery<Page<T>, ApiErrorResponse, Page<R>>({
    queryKey: [...queryKey, { ...params }],
    queryFn: async () => {
      const { data } = await api.get<Page<T>>(uri, {
        params,
      });
      return { ...data };
    },
    ...options,
    select,
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });
}

export function useSliceFetchMapping<T>({
  uri,
  params,
  queryKey,
}: Omit<FetchMappingParams<T>, "options">) {
  return useInfiniteQuery<Slice<T>, ApiErrorResponse>({
    queryKey: [...queryKey, { ...params }],
    queryFn: async ({ pageParam }) => {
      const { data } = await api.get<Slice<T>>(uri, {
        params: { ...params, page: pageParam },
      });
      return { ...data };
    },
    initialPageParam: 0,
    getNextPageParam: ({ last, number }) => (last ? undefined : number + 1),
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
  });
}
