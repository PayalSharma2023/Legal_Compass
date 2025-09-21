// src/hooks/use-toast.ts
import { toast as reactToastify } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const useToast = () => {
  const toast = ({ title, description, variant }: { title: string; description?: string; variant?: "destructive" | "default" }) => {
    reactToastify[variant === "destructive" ? "error" : "success"](`${title}${description ? ` - ${description}` : ""}`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  return { toast };
};
