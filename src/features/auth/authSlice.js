
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authApi from "./authApi";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  accessToken: localStorage.getItem("accessToken") || null,
  refreshToken: localStorage.getItem("refreshToken") || null,
  isLoading: false,
  isError: false,
  message: "",
};

export const registerUser = createAsyncThunk(
  "auth/register",
  async (data, { rejectWithValue }) => {
    try {
      const res = await authApi.register(data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const res = await authApi.login(credentials);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isLoading = false;
      state.isError = false;
      state.message = "";

      localStorage.removeItem("user");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
    },

    /** OAuth case handling */
    setTokenAfterOAuth(state, action) {
      state.accessToken = action.payload.access
      state.refreshToken = action.payload.refresh;
      if (action.payload.user) state.user =  action.payload.user.name;

      localStorage.setItem("accessToken",action.payload.access);
      localStorage.setItem("refreshToken", action.payload.refresh);
      if (action.payload.user) localStorage.setItem("user", JSON.stringify(action.payload.user));
    },

    clearError(state) {
      state.isError = false;
      state.message = "";
    },
  },

  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const { user, token, refresh} = action.payload;

        state.user = user || null;
        state.accessToken = token || null;
        state.refreshToken = refresh || null;

        if (user) localStorage.setItem("user", JSON.stringify(user));
        if (token) localStorage.setItem("accessToken", token);
        if (refresh) localStorage.setItem("refreshToken", refresh);
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || "Registration failed";
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        const { user, token, refresh } = action.payload;

        state.user = user || null;
        state.accessToken = token || null;
        state.refreshToken = refresh || null;

        if (user) localStorage.setItem("user", JSON.stringify(user));
        if (token) localStorage.setItem("accessToken", token);
        if (refresh) localStorage.setItem("refreshToken", refresh);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload || "Login failed";
      });
  },
});

export const { logout, clearError, setTokenAfterOAuth } = authSlice.actions;
export default authSlice.reducer;
