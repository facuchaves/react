/* eslint-disable no-param-reassign */
import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import {getApiErrorMessages} from '../../services/apiError';
import {
  createEntity as createEntityRequest,
  deleteEntity as deleteEntityRequest,
  getEntities,
} from '../../services/entityService';
import {
  CreateEntityRequest,
  Entity,
  ListEntitiesQuery,
  ListEntitiesResponse,
} from '../../types/entity';

export enum EntityStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  ERROR = 'error',
  SUCCESS = 'success',
}

interface EntityState {
  entities: Entity[];
  total: number;
  page: number;
  limit: number;
  query: ListEntitiesQuery;
  status: EntityStatus;
}

const defaultQuery: ListEntitiesQuery = {
  page: 1,
  limit: 10,
  sort: 'name',
  order: 'ASC',
};

const initialState: EntityState = {
  entities: [],
  total: 0,
  page: 1,
  limit: 10,
  query: defaultQuery,
  status: EntityStatus.IDLE,
};

const applyList = (state: EntityState, payload: ListEntitiesResponse) => {
  state.status = EntityStatus.SUCCESS;
  state.entities = payload.items;
  state.total = payload.total;
  state.page = payload.page;
  state.limit = payload.limit;
};

export const getAll = createAsyncThunk(
  'entities/getAll',
  async (query: ListEntitiesQuery | undefined, {getState}) => {
    const currentQuery =
      query ?? (getState() as {entity: EntityState}).entity.query;
    return getEntities(currentQuery);
  },
);

export const createEntity = createAsyncThunk(
  'entities/create',
  async (payload: CreateEntityRequest, {getState, rejectWithValue}) => {
    try {
      await createEntityRequest(payload);
      const {query} = (getState() as {entity: EntityState}).entity;
      return await getEntities(query);
    } catch (error) {
      return rejectWithValue(getApiErrorMessages(error));
    }
  },
);

export const deleteEntity = createAsyncThunk(
  'entities/delete',
  async (entityId: number, {getState, rejectWithValue}) => {
    try {
      await deleteEntityRequest(entityId);
      const {query} = (getState() as {entity: EntityState}).entity;
      return await getEntities(query);
    } catch (error) {
      return rejectWithValue(getApiErrorMessages(error));
    }
  },
);

export const entitySlice = createSlice({
  name: 'entity',
  initialState,
  reducers: {
    setListQuery: (state, action: PayloadAction<ListEntitiesQuery>) => {
      state.query = {...state.query, ...action.payload};
      state.status = EntityStatus.IDLE;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAll.pending, (state) => {
        state.status = EntityStatus.LOADING;
      })
      .addCase(getAll.fulfilled, (state, action) => {
        applyList(state, action.payload);
      })
      .addCase(getAll.rejected, (state) => {
        state.status = EntityStatus.ERROR;
      })
      .addCase(createEntity.fulfilled, (state, action) => {
        applyList(state, action.payload);
      })
      .addCase(deleteEntity.fulfilled, (state, action) => {
        applyList(state, action.payload);
      });
  },
});

export const {setListQuery} = entitySlice.actions;
export default entitySlice.reducer;
