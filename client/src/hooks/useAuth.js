/**
 * useAuth — Custom hook for authentication
 * Provides login, signup, logout actions and user state
 */

import { useDispatch, useSelector } from "react-redux";
import {
  selectUser,
  selectIsAuthenticated,
  selectJustSignedUp,
  logout as logoutAction,
  dismissWelcome,
} from "../features/auth/authSlice";
import { useSignupMutation, useLoginMutation } from "../services/authApi";
import { apiSlice } from "../services/apiSlice";
import { addToast } from "../features/ui/uiSlice";

export function useAuth() {
  const dispatch = useDispatch();
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const justSignedUp = useSelector(selectJustSignedUp);

  const [signupMutation, signupState] = useSignupMutation();
  const [loginMutation, loginState] = useLoginMutation();

  async function login(credentials) {
    const result = await loginMutation(credentials).unwrap();
    return result;
  }

  async function signup(details) {
    const result = await signupMutation(details).unwrap();
    return result;
  }

  function logout() {
    dispatch(logoutAction());
    // Reset all RTK Query cache on logout
    dispatch(apiSlice.util.resetApiState());
    dispatch(addToast({ message: "You have been logged out.", type: "info" }));
  }

  function dismissWelcomeBanner() {
    dispatch(dismissWelcome());
  }

  return {
    user,
    isAuthenticated,
    justSignedUp,
    login,
    signup,
    logout,
    dismissWelcomeBanner,
    isLoggingIn: loginState.isLoading,
    isSigningUp: signupState.isLoading,
    loginError: loginState.error?.data?.error,
    signupError: signupState.error?.data?.error,
  };
}
