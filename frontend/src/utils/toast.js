import toast from "react-hot-toast";

const toastConfig = {
  duration: 2000,
  style: {
    background: "#1a0f0a",
    color: "#f5f5dc",
    border: "1px solid #d4af37",
    borderRadius: "12px",
    padding: "16px",
  },
  success: {
    iconTheme: {
      primary: "#d4af37",
      secondary: "#1a0f0a",
    },
  },
  error: {
    iconTheme: {
      primary: "#ef4444",
      secondary: "#1a0f0a",
    },
  },
};

export const showToast = {
  success: (message) => toast.success(message, toastConfig),
  error: (message) => toast.error(message, toastConfig),
  loading: (message) => toast.loading(message, toastConfig),
  promise: (promise, messages) => toast.promise(promise, messages, toastConfig),
};
