import {
  createApi,
  fakeBaseQuery,
} from '@reduxjs/toolkit/query/react';
import { TAGS } from '@store/tags';

import type { ApiError } from './errors';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery<ApiError>(),
  tagTypes: Object.values(TAGS),
  endpoints: () => ({}),
});
