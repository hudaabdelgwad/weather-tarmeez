import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchWeather = createAsyncThunk(
  "wather/fetchWeather",
  async () => {
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather?lat=24.7136&lon=46.6753&appid=ef004d9af339efc54327f3f5ad3da0ba"
    );

    const responseTemp = Math.round(response.data.main.temp - 272.15);
    const condition = response.data.weather[0].description;
    const min = Math.round(response.data.main.temp_min - 272.15);
    const max = Math.round(response.data.main.temp_max - 272.15);
    const icon = `https://openweathermap.org/img/wn/${response.data.weather[0].icon}@2x.png`;

    return { number: responseTemp, condition, min, max, icon };
  }
);

 const weatherApiSlice = createSlice({
  name: "weatherApi",
  initialState: {
    isLoading: false,
    weather: {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather=action.payload;
      })
      .addCase(fetchWeather.rejected, (state, action) => {
        state.isLoading = false;
      });
  },
});


export default weatherApiSlice.reducer;