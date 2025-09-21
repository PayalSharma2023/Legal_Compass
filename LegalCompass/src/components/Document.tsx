// src/components/DocumentUploader.tsx
import React, { useState } from "react";
import { Upload, FileText, Scale, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { useFileUpload } from "../hooks/useFileUpload";
import Navbar from "./Navbar";

const DocumentUploader: React.FC = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const { progress, uploading, error, success, uploadFile } = useFileUpload();

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(true); };
  const handleDragLeave = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(false); };
  const handleDrop = (e: React.DragEvent) => { e.preventDefault(); setIsDragOver(false); uploadFile(e.dataTransfer.files); };

  return (
    <div className="min-h-screen bg-background">
      <Navbar showAuthButtons />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="card-legal p-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6">
              <Scale className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">
              Upload & Analyze Legal Documents
            </h1>
            <p className="text-muted-foreground">
              Get instant summaries, key obligations, and AI-powered answers for your legal files.
            </p>
          </div>
        </div>

        <div
          className={`upload-zone border-2 border-dashed rounded-lg p-8 transition-colors ${
            isDragOver ? "border-primary bg-accent/20" : "border-gray-300"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="p-4 bg-accent rounded-full">
              <FileText className="h-12 w-12 text-primary" />
            </div>

            <h3 className="text-lg font-semibold text-foreground">Drag & drop your document here</h3>
            <p className="text-muted-foreground">Supports PDF, TXT, DOC, DOCX (max 10MB)</p>

            <label className="flex items-center gap-2 px-6 py-2 bg-white border rounded-full cursor-pointer">
              {uploading ? <Loader2 className="w-4 h-4 animate-spin text-blue-600" /> : <Upload className="w-4 h-4 text-blue-600" />}
              <span>{uploading ? "Uploading…" : "Choose File"}</span>
              <input type="file" className="hidden" onChange={(e) => uploadFile(e.target.files)} />
            </label>

            {uploading && (
              <div className="w-64 h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                <div className="h-2 bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
              </div>
            )}

            {success && !uploading && (
              <div className="flex items-center gap-2 text-green-600 text-sm mt-2">
                <CheckCircle2 className="w-4 h-4" /> Uploaded successfully!
              </div>
            )}

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm mt-2">
                <AlertCircle className="w-4 h-4" /> {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentUploader;
