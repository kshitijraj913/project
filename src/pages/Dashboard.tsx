import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FileText, LogOut, Plus, Search, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import FileUploadZone from "@/components/FileUploadZone";
import DocumentCard, { type DocumentData } from "@/components/DocumentCard";
import DocumentViewer from "@/components/DocumentViewer";
import TutorialDialog from "@/components/TutorialDialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { toast } from "sonner";

// Demo data for UI preview
const DEMO_DOCUMENTS: DocumentData[] = [
  {
    id: "1",
    name: "Research Paper - Machine Learning.pdf",
    type: "pdf",
    uploadedAt: "2 hours ago",
    status: "completed",
    summary: "This paper explores recent advances in machine learning, focusing on transformer architectures and their applications in natural language processing. Key findings include improved accuracy in text classification tasks.",
    extractedText: "Abstract: In recent years, machine learning has seen tremendous growth...\n\nIntroduction: The field of artificial intelligence continues to evolve rapidly...",
  },
  {
    id: "2",
    name: "Invoice-2024-March.pdf",
    type: "pdf",
    uploadedAt: "1 day ago",
    status: "completed",
    summary: "Invoice from Acme Corp for consulting services rendered in March 2024. Total amount: $4,500. Payment due: April 15, 2024.",
    extractedText: "INVOICE\nDate: March 31, 2024\nInvoice #: INV-2024-003\n\nBill To: Client Corp\nFrom: Acme Corp\n\nServices: Consulting\nAmount: $4,500.00",
  },
  {
    id: "3",
    name: "Whiteboard Notes.jpg",
    type: "image",
    uploadedAt: "3 days ago",
    status: "completed",
    summary: "Whiteboard notes from a brainstorming session covering product roadmap items, including user authentication, dashboard redesign, and API integration milestones.",
    extractedText: "Q2 Roadmap\n- Auth system\n- Dashboard v2\n- API integration\n- Mobile responsive\n\nPriority: High → Auth, Dashboard",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState<DocumentData[]>(DEMO_DOCUMENTS);
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    const tutorialSeen = localStorage.getItem("docuscan_tutorial_seen");
    if (!tutorialSeen) {
      setShowTutorial(true);
    }
  }, []);

  const handleTutorialClose = () => {
    setShowTutorial(false);
    localStorage.setItem("docuscan_tutorial_seen", "true");
  };

  const handleFileSelect = (file: File) => {
    setIsProcessing(true);
    // TODO: Replace with actual AI processing via edge function
    setTimeout(() => {
      const newDoc: DocumentData = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type.startsWith("image/") ? "image" : "pdf",
        uploadedAt: "Just now",
        status: "completed",
        summary: "This document has been analyzed by AI. The content appears to contain important information that has been extracted and summarized for your convenience.",
        extractedText: "Sample extracted text from the uploaded document. This will be replaced with actual OCR results when the AI backend is connected.",
      };
      setDocuments((prev) => [newDoc, ...prev]);
      setIsProcessing(false);
      setUploadOpen(false);
      toast.success("Document analyzed successfully!");
    }, 2500);
  };

  const handleDocClick = (doc: DocumentData) => {
    setSelectedDoc(doc);
    setViewerOpen(true);
  };

  const filteredDocs = documents.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="container flex items-center justify-between h-16 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground hidden sm:inline">DocuScan AI</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                // TODO: actual logout
                navigate("/");
              }}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 sm:px-6 py-8 max-w-4xl">
        {/* Welcome & Upload */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Your Documents</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {documents.length} document{documents.length !== 1 ? "s" : ""} analyzed
            </p>
          </div>
          <Button variant="hero" onClick={() => setUploadOpen(true)}>
            <Plus className="w-4 h-4" />
            Upload Document
          </Button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value.slice(0, 200))}
            maxLength={200}
          />
        </div>

        {/* Document List */}
        {filteredDocs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Sparkles className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-semibold text-foreground">
              {searchQuery ? "No documents found" : "No documents yet"}
            </h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              {searchQuery
                ? "Try a different search term"
                : "Upload your first document to get started with AI-powered analysis"}
            </p>
            {!searchQuery && (
              <Button variant="hero" className="mt-4" onClick={() => setUploadOpen(true)}>
                <Plus className="w-4 h-4" />
                Upload Document
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-3">
            {filteredDocs.map((doc, i) => (
              <div
                key={doc.id}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <DocumentCard document={doc} onClick={handleDocClick} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Upload Dialog */}
      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
          </DialogHeader>
          <FileUploadZone onFileSelect={handleFileSelect} isProcessing={isProcessing} />
        </DialogContent>
      </Dialog>

      {/* Document Viewer */}
      <DocumentViewer
        document={selectedDoc}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />

      {/* Tutorial */}
      <TutorialDialog open={showTutorial} onClose={handleTutorialClose} />
    </div>
  );
};

export default Dashboard;
