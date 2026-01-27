import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, RotateCcw, MessageSquare, ChevronDown, ChevronUp } from "lucide-react";

interface HumanReviewPanelProps {
  onApprove: () => void;
  onRequestChanges: (feedback: string) => void;
  onAddComment: (comment: string) => void;
}

export function HumanReviewPanel({
  onApprove,
  onRequestChanges,
  onAddComment,
}: HumanReviewPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [comment, setComment] = useState("");
  const [showCommentField, setShowCommentField] = useState(false);

  const handleAddComment = () => {
    if (comment.trim()) {
      onAddComment(comment);
      setComment("");
      setShowCommentField(false);
    }
  };

  const handleRequestChanges = () => {
    if (comment.trim()) {
      onRequestChanges(comment);
      setComment("");
      setShowCommentField(false);
    } else {
      setShowCommentField(true);
    }
  };

  return (
    <div className="rounded-lg border border-border bg-card animate-fade-in">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-accent/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">
            Human-in-the-Loop Review
          </span>
          <span className="text-xs text-muted-foreground">(Optional)</span>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 border-t border-border pt-4">
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={onApprove}
              variant="outline"
              className="border-success/30 text-success hover:bg-success/10 hover:text-success"
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Approve
            </Button>
            <Button
              onClick={handleRequestChanges}
              variant="outline"
              className="border-warning/30 text-warning hover:bg-warning/10 hover:text-warning"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Request Changes
            </Button>
            <Button
              onClick={() => setShowCommentField(!showCommentField)}
              variant="outline"
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Add Comment
            </Button>
          </div>

          {showCommentField && (
            <div className="space-y-3">
              <Textarea
                placeholder="Enter your feedback or comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-[100px] resize-none"
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleAddComment}
                  size="sm"
                  disabled={!comment.trim()}
                >
                  Submit
                </Button>
                <Button
                  onClick={() => {
                    setShowCommentField(false);
                    setComment("");
                  }}
                  size="sm"
                  variant="ghost"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
