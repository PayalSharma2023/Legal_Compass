import { useLocation } from "react-router-dom";
import { FileText, Calendar, BookOpen, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import FloatingActionButton from "@/components/FloatingActionButton";
import { jsPDF } from "jspdf";

const Workspace = () => {
  const location = useLocation();
  const fileName = location.state?.fileName || "Document.pdf";
  const [showTranslation, setShowTranslation] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleExportPDF = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    });

    // Add document title
    doc.setFontSize(16);
    doc.text(fileName, 40, 40);

    // Add main document content
    doc.setFontSize(12);
    const lines = doc.splitTextToSize(documentContent, 500); // Wrap text
    doc.text(lines, 40, 70);

    // Save the PDF
    doc.save(fileName);
  };

  // Mock document content
  const documentContent = `EMPLOYMENT AGREEMENT

This Employment Agreement ("Agreement") is entered into as of January 1, 2024, between TechCorp Inc., a Delaware corporation ("Company"), and John Smith ("Employee").

1. POSITION AND DUTIES
Employee shall serve as Senior Software Engineer and shall perform duties as assigned by the Company's management.

2. COMPENSATION
Company shall pay Employee a base salary of $120,000 per year, payable in accordance with Company's regular payroll practices.

3. BENEFITS
Employee shall be eligible for Company's standard benefits package including health insurance, retirement plan contributions, and paid time off.

4. TERM
This Agreement shall commence on January 1, 2024, and shall continue until terminated in accordance with the provisions hereof.

5. TERMINATION
Either party may terminate this Agreement with thirty (30) days written notice.

[Document continues...]`;

  return (
    <div className="min-h-screen bg-background">
      <Navbar showAuthButtons />

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Document Analysis
          </h1>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>{fileName}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Document Preview */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              Document Preview
            </h2>
            <div className="document-preview">
              <div className="text-sm text-muted-foreground mb-4">
                Page 1 of 5 • {fileName}
              </div>
              <div className="prose prose-sm max-w-none">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {documentContent}
                </pre>
              </div>
            </div>
          </div>

          {/* Analysis Panel */}
          <div className="space-y-6">
            {/* Simplified Summary */}
            <div id="summary" className="feature-section">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-foreground">
                  Simplified Summary
                </h2>
                <button
                  onClick={() => setShowTranslation(!showTranslation)}
                  className="flex items-center space-x-2 text-sm text-primary hover:text-primary-hover transition-colors"
                >
                  <Globe className="h-4 w-4" />
                  <span>Translate</span>
                </button>
              </div>

              <div className="space-y-4">
                {!showTranslation ? (
                  <div className="text-foreground leading-relaxed">
                    <p className="mb-4">
                      This is an employment contract between TechCorp Inc. and
                      John Smith for a Senior Software Engineer position.
                    </p>
                    <h4 className="font-semibold mb-2">Key Points:</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Annual salary: $120,000</li>
                      <li>Position: Senior Software Engineer</li>
                      <li>Start date: January 1, 2024</li>
                      <li>Either party can terminate with 30 days notice</li>
                      <li>Includes standard benefits package</li>
                    </ul>
                  </div>
                ) : (
                  <div className="text-foreground leading-relaxed bg-accent/50 p-4 rounded-lg">
                    <p className="mb-4 italic">
                      [Translated version] Este es un contrato de trabajo entre
                      TechCorp Inc. y John Smith para un puesto de Ingeniero de
                      Software Senior.
                    </p>
                    <h4 className="font-semibold mb-2">Puntos Clave:</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      <li>Salario anual: $120,000</li>
                      <li>Posición: Ingeniero de Software Senior</li>
                      <li>Fecha de inicio: 1 de enero de 2024</li>
                      <li>
                        Cualquier parte puede terminar con 30 días de aviso
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Feature Toolbar */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection("summary")}
                className="btn-feature"
              >
                <FileText className="h-4 w-4 mr-2" />
                Summarize
              </button>
              <button
                onClick={() => scrollToSection("timeline")}
                className="btn-feature"
              >
                <Calendar className="h-4 w-4 mr-2" />
                Critical Timeline
              </button>
              <button
                onClick={() => scrollToSection("glossary")}
                className="btn-feature"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Glossary
              </button>
              {/* Export PDF */}
              <button
                onClick={handleExportPDF}
                className="btn-feature"
              >
                <FileText className="h-4 w-4 mr-2" />
                Export PDF
              </button>
            </div>

            {/* Critical Timeline */}
            <div id="timeline" className="feature-section">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Critical Timeline
              </h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-accent/50 rounded-lg">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Employment Start Date
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      January 1, 2024
                    </p>
                    <p className="text-sm text-foreground mt-1">
                      Employee begins work as Senior Software Engineer
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-secondary/10 rounded-lg">
                  <div className="w-3 h-3 bg-secondary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Termination Notice Period
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      30 days required
                    </p>
                    <p className="text-sm text-foreground mt-1">
                      Either party must provide written notice 30 days before
                      termination
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-3 bg-accent/50 rounded-lg">
                  <div className="w-3 h-3 bg-primary rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Benefits Eligibility
                    </h4>
                    <p className="text-sm text-muted-foreground">Immediate</p>
                    <p className="text-sm text-foreground mt-1">
                      Employee eligible for health insurance and retirement
                      benefits upon start
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Glossary */}
            <div id="glossary" className="feature-section">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                Legal Glossary
              </h2>
              <div className="space-y-4">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground">
                    Employment Agreement
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    A legal contract between an employer and employee that
                    outlines the terms and conditions of employment, including
                    salary, duties, and termination procedures.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-foreground">
                    Written Notice
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Formal communication in writing (not verbal) that serves as
                    official notification of intent to terminate the employment
                    relationship.
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold text-foreground">
                    Delaware Corporation
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    A company incorporated under Delaware state law. Many large
                    companies choose Delaware for incorporation due to its
                    business-friendly legal environment.
                  </p>
                </div>

                <div className="border-l-4 border-secondary pl-4">
                  <h4 className="font-semibold text-foreground">Base Salary</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    The fixed amount of money paid to an employee, excluding
                    bonuses, overtime, or other additional compensation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FloatingActionButton />
    </div>
  );
};

export default Workspace;
