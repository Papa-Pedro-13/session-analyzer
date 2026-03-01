import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type SortType = 'startedAt' | 'severity';

export interface SessionFilters {
  jsErrors?: boolean;
  failedRequests?: boolean;
  pendingRequests?: boolean;
  rageClicks?: boolean;
  deadClicks?: boolean;
  corrupted?: boolean;
  urlQuery?: string;
}

interface SessionListState {
  page: number;
  sortBy: SortType;
  filters: SessionFilters;
  scrollOffset: number;
}

const initialState: SessionListState = {
  page: 1,
  sortBy: 'startedAt',
  filters: {},
  scrollOffset: 0,
};

const sessionListSlice = createSlice({
  name: 'sessionList',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setSort(state, action: PayloadAction<SortType>) {
      state.sortBy = action.payload;
    },
    setFilters(state, action: PayloadAction<SessionFilters>) {
      state.filters = action.payload;
    },
    setScrollOffset(state, action: PayloadAction<number>) {
      state.scrollOffset = action.payload;
    },
    resetFilters(state) {
      state.filters = {};
    },
  },
});

export const { setPage, setSort, setFilters, setScrollOffset, resetFilters } =
  sessionListSlice.actions;

export default sessionListSlice.reducer;
