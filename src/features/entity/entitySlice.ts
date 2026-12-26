/* eslint-disable no-param-reassign */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getApiErrorMessages} from '../../services/apiError';
import {
  createEntity as createEntityRequest,
  deleteEntity as deleteEntityRequest,
  getEntities,
} from '../../services/entityService';
import {CreateEntityRequest, Entity} from '../../types/entity';

export enum EntityStatus {
  IDLE = 'idle',
  LOADING = 'loading',
  ERROR = 'error',
  SUCCESS = 'success',
}

interface EntityState {
  entities: Entity[];
  status: EntityStatus;
}

const initialState: EntityState = {
  entities: [],
  status: EntityStatus.IDLE,
};

export const getAll = createAsyncThunk(`entities/getAll`, getEntities);

export const createEntity = createAsyncThunk(
  'entities/create',
  async (payload: CreateEntityRequest, {rejectWithValue}) => {
    try {
      await createEntityRequest(payload);
      return await getEntities();
    } catch (error) {
      return rejectWithValue(getApiErrorMessages(error));
    }
  },
);

export const deleteEntity = createAsyncThunk(
  'entities/delete',
  async (entityId: number, {rejectWithValue}) => {
    try {
      await deleteEntityRequest(entityId);
      return await getEntities();
    } catch (error) {
      return rejectWithValue(getApiErrorMessages(error));
    }
  },
);

export const entitySlice = createSlice({
  name: 'entity',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAll.pending, (state) => {
        state.status = EntityStatus.LOADING;
      })
      .addCase(getAll.fulfilled, (state, action) => {
        state.status = EntityStatus.SUCCESS;
        state.entities = action.payload;
      })
      .addCase(getAll.rejected, (state) => {
        state.status = EntityStatus.ERROR;
      })
      .addCase(createEntity.fulfilled, (state, action) => {
        state.status = EntityStatus.SUCCESS;
        state.entities = action.payload;
      })
      .addCase(deleteEntity.fulfilled, (state, action) => {
        state.status = EntityStatus.SUCCESS;
        state.entities = action.payload;
      });
  },
});

export default entitySlice.reducer;
