import { configureStore } from '@reduxjs/toolkit'
import weatherApiReducer from './weatherApiSlicer'
export  const store = configureStore({
  reducer: {
    weather: weatherApiReducer
  }
})