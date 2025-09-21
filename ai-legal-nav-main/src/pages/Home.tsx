import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, FileText, Scale } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";

const Home = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    const file = files[0];
    
    // Mock file validation
    if (!file.name.toLowerCase().endsWith('.pdf') && !file.name.toLowerCase().endsWith('.txt')) {
      toast({
        title: "Unsupported file type",
        description: "Please upload a PDF or text document.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Document uploaded!",
      description: `${file.name} is being processed...`,
    });

    // Navigate to workspace with mock data
    setTimeout(() => {
      navigate("/workspace", { state: { fileName: file.name } });
    }, 1500);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileUpload(e.target.files);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar showAuthButtons />
      
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="card-legal p-8 mb-8">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6">
              <Scale className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Welcome to <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Legal Compass</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Transform complex legal documents into clear, understandable language with AI-powered analysis. 
            </p>
          </div>
        </div>

        {/* Upload Section */}
        <div className="card-legal p-8">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Upload Your Legal Document
          </h2>
          
          <div
            className={`upload-zone ${isDragOver ? 'border-primary bg-accent' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 bg-accent rounded-full">
                <FileText className="h-12 w-12 text-primary" />
              </div>
              
              <div className="text-center">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Drag & drop your document here
                </h3>
                <p className="text-muted-foreground mb-4">
                  Supports PDF and text files up to 10MB
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4">
                <label className="btn-hero flex gap-4 cursor-pointer">
                  <Upload className="h-5 w-5 mr-2" />
                  Choose File
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.txt,.doc,.docx"
                    onChange={handleFileInputChange}
                  />
                </label>
                
                <span className="text-muted-foreground">or</span>
                
                <button 
                  onClick={() => navigate("/workspace", { state: { fileName: "Sample_Contract.pdf" } })}
                  className="btn-feature"
                >
                  Try Sample Document
                </button>
              </div>
            </div>
          </div>

          {/* Features Preview */}
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Instant Summary</h3>
              <p className="text-sm text-muted-foreground">
                Get plain-language summaries of complex legal documents
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                <Scale className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Key Obligations</h3>
              <p className="text-sm text-muted-foreground">
                Extract important deadlines, obligations, and terms
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mx-auto mb-3">
                <Upload className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">AI Chat</h3>
              <p className="text-sm text-muted-foreground">
                Ask questions and get detailed explanations about your document
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;