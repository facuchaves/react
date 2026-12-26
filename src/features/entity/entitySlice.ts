/* eslint-disable no-param-reassign */
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getEntities} from '../../services/entityService';
import {Entity} from '../../types/entity';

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

export const entitySlice = createSlice({
  name: 'entity',
  initialState,
  reducers: {
    createEntity: (state, {payload}: {payload: Entity}) => {
      state.entities.push(payload);
    },
    updateEntity: (state, {payload}: {payload: Entity}) => {
      const existingEntity = state.entities.find(
        (entity) => entity.id === payload.id,
      );
      if (existingEntity) {
        existingEntity.name = `${payload.name} edited`;
        existingEntity.score = payload.score;
      }
    },
    deleteEntity: (state, {payload}: {payload: number}) => {
      state.entities = state.entities.filter((entity) => entity.id !== payload);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAll.pending, (state) => {
        state.status = EntityStatus.LOADING;
      })
      .addCase(getAll.fulfilled, (state, action) => {
        state.status = EntityStatus.SUCCESS;
        state.entities = action.payload as Entity[];
      })
      .addCase(getAll.rejected, (state) => {
        state.status = EntityStatus.ERROR;
      });
  },
});

export const {createEntity, updateEntity, deleteEntity} = entitySlice.actions;

export default entitySlice.reducer;
