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
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [documents, setDocuments] = useState<DocumentData[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showTutorial, setShowTutorial] = useState(false);
  const [loadingDocs, setLoadingDocs] = useState(true);

  // Load documents from Supabase
  useEffect(() => {
    if (!user) return;
    const fetchDocs = async () => {
      const { data, error } = await supabase
        .from("documents")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        toast.error("Failed to load documents");
        console.error(error);
      } else {
        setDocuments(
          (data || []).map((d) => ({
            id: d.id,
            name: d.name,
            type: d.file_type as "pdf" | "image",
            uploadedAt: new Date(d.created_at).toLocaleDateString(),
            status: d.status as "processing" | "completed" | "error",
            summary: d.summary || undefined,
            extractedText: d.extracted_text || undefined,
          }))
        );
      }
      setLoadingDocs(false);
    };
    fetchDocs();
  }, [user]);

  useEffect(() => {
    const tutorialSeen = localStorage.getItem("docuscan_tutorial_seen");
    if (!tutorialSeen) setShowTutorial(true);
  }, []);

  const handleTutorialClose = () => {
    setShowTutorial(false);
    localStorage.setItem("docuscan_tutorial_seen", "true");
  };

  const handleFileSelect = async (file: File) => {
    if (!user) return;
    setIsProcessing(true);

    try {
      const fileType = file.type.startsWith("image/") ? "image" : "pdf";
      const filePath = `${user.id}/${Date.now()}_${file.name}`;

      // Upload file to storage
      const { error: uploadError } = await supabase.storage
        .from("documents")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Create document record
      const { data: docData, error: insertError } = await supabase
        .from("documents")
        .insert({
          user_id: user.id,
          name: file.name,
          file_type: fileType,
          file_path: filePath,
          status: "processing",
        })
        .select()
        .single();

      if (insertError) throw insertError;

      // Add to local state immediately
      const newDoc: DocumentData = {
        id: docData.id,
        name: docData.name,
        type: fileType,
        uploadedAt: "Just now",
        status: "processing",
      };
      setDocuments((prev) => [newDoc, ...prev]);
      setUploadOpen(false);

      // Trigger AI processing
      const { data: session } = await supabase.auth.getSession();
      const response = await supabase.functions.invoke("process-document", {
        body: {
          documentId: docData.id,
          filePath,
          fileName: file.name,
          fileType,
        },
      });

      if (response.error) {
        toast.error("AI processing failed. Document saved.");
        setDocuments((prev) =>
          prev.map((d) =>
            d.id === docData.id ? { ...d, status: "error" as const } : d
          )
        );
      } else {
        const result = response.data;
        setDocuments((prev) =>
          prev.map((d) =>
            d.id === docData.id
              ? {
                  ...d,
                  status: "completed" as const,
                  summary: result.summary,
                  extractedText: result.extracted_text,
                }
              : d
          )
        );
        toast.success("Document analyzed successfully!");
      }
    } catch (error: any) {
      toast.error(error.message || "Upload failed");
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDocClick = (doc: DocumentData) => {
    setSelectedDoc(doc);
    setViewerOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const filteredDocs = documents.filter((d) =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="container flex items-center justify-between h-16 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground hidden sm:inline">DocuScan AI</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container px-4 sm:px-6 py-8 max-w-4xl">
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

        {loadingDocs ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          </div>
        ) : filteredDocs.length === 0 ? (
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

      <Dialog open={uploadOpen} onOpenChange={setUploadOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Document</DialogTitle>
          </DialogHeader>
          <FileUploadZone onFileSelect={handleFileSelect} isProcessing={isProcessing} />
        </DialogContent>
      </Dialog>

      <DocumentViewer
        document={selectedDoc}
        open={viewerOpen}
        onClose={() => setViewerOpen(false)}
      />

      <TutorialDialog open={showTutorial} onClose={handleTutorialClose} />
    </div>
  );
};

export default Dashboard;
