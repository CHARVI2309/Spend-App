/**
 * useToast — Custom hook for showing toast notifications
 */

import { useDispatch } from "react-redux";
import { addToast } from "../features/ui/uiSlice";

export function useToast() {
  const dispatch = useDispatch();

  return {
    toast: (message, type = "info") => dispatch(addToast({ message, type })),
    success: (message) => dispatch(addToast({ message, type: "success" })),
    error: (message) => dispatch(addToast({ message, type: "error" })),
    warning: (message) => dispatch(addToast({ message, type: "warning" })),
    info: (message) => dispatch(addToast({ message, type: "info" })),
  };
}
