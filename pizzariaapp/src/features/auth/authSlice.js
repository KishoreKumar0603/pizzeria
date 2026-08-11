import { createSlice } from "@reduxjs/toolkit";
import { getData, setData, removeData } from "../../utils/localStorage";
import { STORAGE_KEYS } from "../../utils/storageKeys";

const users = getData(STORAGE_KEYS.USERS) || [];
const currentUser = getData(STORAGE_KEYS.CURRENT_USER);

const initialState = {
  users,
  currentUser,
  isAuthenticated: !!currentUser,

  error: null,
  success: null,
};
const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    register(state, action) {
      const newUser = action.payload;

      const userExists = state.users.some(
        (user) =>
          user.username === newUser.username || user.email === newUser.email,
      );

      if (userExists) {
        state.error = "Username or Email already exists.";
        state.success = null;
        return;
      }

      state.users.push(newUser);

      state.error = null;
      state.success = "Registration Successful.";

      setData(STORAGE_KEYS.USERS, state.users);
    },

    login(state, action) {
      const { email, password } = action.payload;

      const user = state.users.find(
        (user) => user.email === email && user.password === password,
      );

      if (!user) {
        state.error = "Invalid email or Password.";
        state.success = null;
        return;
      }

      state.currentUser = user;
      state.isAuthenticated = true;

      state.error = null;
      state.success = "Login Successful.";

      setData(STORAGE_KEYS.CURRENT_USER, user);
    },

    logout(state) {
      state.currentUser = null;
      state.isAuthenticated = false;

      state.error = null;
      state.success = null;

      removeData(STORAGE_KEYS.CURRENT_USER);
    },
    clearMessages(state) {
      state.error = null;
      state.success = null;
    },
  },
});

export const { register, login, logout, clearMessages } = authSlice.actions;

export default authSlice.reducer;
