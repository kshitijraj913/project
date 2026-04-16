import { FileText, Image, Clock, Sparkles, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface DocumentData {
  id: string;
  name: string;
  type: "pdf" | "image";
  uploadedAt: string;
  status: "processing" | "completed" | "error";
  summary?: string;
  extractedText?: string;

  file_path?: string; // 👈 add this
  fileUrl?: string;   // 👈 add this
}

interface DocumentCardProps {
  document: DocumentData;
  onClick: (doc: DocumentData) => void;
  onDelete: (id: string) => void; // ✅ add this
}

const DocumentCard = ({ document, onClick, onDelete }: DocumentCardProps) => {
  const Icon = document.type === "image" ? Image : FileText;

  const statusConfig = {
    processing: { label: "Processing", className: "bg-secondary text-secondary-foreground" },
    completed: { label: "Completed", className: "bg-primary/10 text-primary" },
    error: { label: "Error", className: "bg-destructive/10 text-destructive" },
  };

  const status = statusConfig[document.status];

  return (
    <Card
      className="group cursor-pointer transition-all duration-200 hover:shadow-elevated hover:border-primary/30 border-border/50"
      onClick={() => onClick(document)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors">
            <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-medium text-foreground text-sm truncate">{document.name}</h3>
              <Badge variant="secondary" className={status.className}>
                {document.status === "processing" && <Sparkles className="w-3 h-3 mr-1 animate-spin" />}
                {status.label}
              </Badge>
              <button
  onClick={(e) => {
    e.stopPropagation();
    onDelete(document.id);
  }}
  className="text-xs text-red-500 hover:underline"
>
  Delete
</button>
            </div>
            {document.summary && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{document.summary}</p>
            )}
            <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
              <Clock className="w-3 h-3" />
              <span>{document.uploadedAt}</span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-3" />
        </div>
      </CardContent>
    </Card>
  );
};

export default DocumentCard;
