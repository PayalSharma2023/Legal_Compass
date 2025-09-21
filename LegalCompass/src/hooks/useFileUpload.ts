// src/hooks/useFileUpload.ts
import { useState } from "react";
import { useToast } from "./use-toast";
import { useNavigate } from "react-router-dom";

export const useFileUpload = () => {
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const { toast } = useToast();
  const navigate = useNavigate();

  const uploadFile = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    // Validate file type
    const allowed = [".pdf", ".txt", ".doc", ".docx"];
    if (!allowed.some((ext) => file.name.toLowerCase().endsWith(ext))) {
      toast({
        title: "Unsupported file type",
        description: "Please upload a PDF, text, or Word document.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    setProgress(0);
    setError(null);
    setSuccess(false);

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Simulated API call
      const response = await fetch("/api/documents/upload", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Upload failed");

      // Fake progress for demo
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((res) => setTimeout(res, 150));
        setProgress(i);
      }

      setSuccess(true);
      toast({ title: "Document uploaded!", description: `${file.name} is ready.` });

      // Navigate to workspace
      setTimeout(() => {
        navigate("/workspace", { state: { fileName: file.name } });
      }, 1000);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return { progress, uploading, error, success, uploadFile };
};
