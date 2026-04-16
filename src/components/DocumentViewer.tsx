import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Image, Sparkles, Copy, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";
import type { DocumentData } from "./DocumentCard";

interface DocumentViewerProps {
  document: DocumentData | null;
  open: boolean;
  onClose: () => void;
}

{document?.type === "pdf" ? (
  <iframe
    src={document.fileUrl}
    className="w-full h-[500px]"
  />
) : (
  <img
    src={document.fileUrl}
    className="w-full"
  />
)}

const DocumentViewer = ({ document, open, onClose }: DocumentViewerProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!document) return null;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopiedField(null), 2000);
  };

  const Icon = document.type === "image" ? Image : FileText;

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
              <Icon className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <SheetTitle className="text-left">{document.name}</SheetTitle>
              <p className="text-xs text-muted-foreground">{document.uploadedAt}</p>
            </div>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Summary Section */}
          {document.summary && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="font-semibold text-sm text-foreground">AI Summary</h3>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(document.summary!, "summary")}
                >
                  {copiedField === "summary" ? (
                    <CheckCheck className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <div className="rounded-lg bg-primary/5 border border-primary/10 p-4">
                <p className="text-sm text-foreground leading-relaxed">{document.summary}</p>
              </div>
            </div>
          )}

          <Separator />

          {/* Extracted Text */}
          {document.extractedText && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm text-foreground">Extracted Text</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(document.extractedText!, "text")}
                >
                  {copiedField === "text" ? (
                    <CheckCheck className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <div className="rounded-lg bg-muted p-4 max-h-80 overflow-y-auto">
                <p className="text-sm text-foreground/80 whitespace-pre-wrap font-mono leading-relaxed">
                  {document.extractedText}
                </p>
              </div>
            </div>
          )}

          {document.status === "processing" && (
            <div className="flex flex-col items-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center animate-pulse-glow">
                <Sparkles className="w-6 h-6 text-primary-foreground animate-spin" />
              </div>
              <p className="text-sm text-muted-foreground">Analyzing your document...</p>
            </div>
          )}

          {document.status === "error" && (
            <div className="rounded-lg bg-destructive/5 border border-destructive/20 p-4">
              <p className="text-sm text-destructive">
                There was an error processing this document. Please try uploading it again.
              </p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default DocumentViewer;
