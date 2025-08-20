import { configureStore } from '@reduxjs/toolkit'
import { sectorSlice } from './slices/sectorSlice'

export const store = configureStore({
  reducer: {
    sector: sectorSlice.reducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
