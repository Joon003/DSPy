import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OutputComparison } from "./OutputComparison";
import { ValidationSummary } from "./ValidationSummary";
import { MetricsPanel } from "./MetricsPanel";
import { HumanReviewPanel } from "./HumanReviewPanel";
import { useToast } from "@/hooks/use-toast";

interface ResultsViewProps {
  task: {
    goal: string;
    domain: string;
    context: string;
  };
  results: {
    beforeOutput: string;
    afterOutput: string;
    rules: { name: string; passed: boolean }[];
    accuracy: number;
    iterations: number;
    topViolatedRule: string | null;
    iterationHistory?: Array<{
      iteration: number;
      output: string;
      score: number;
      violations: string[];
      accuracy: number;
    }>;
  };
  onBack: () => void;
  onNewTask: () => void;
}

export function ResultsView({ task, results, onBack, onNewTask }: ResultsViewProps) {
  const { toast } = useToast();

  const handleApprove = () => {
    toast({
      title: "Output Approved",
      description: "The generated output has been approved and saved.",
    });
  };

  const handleRequestChanges = (feedback: string) => {
    toast({
      title: "Changes Requested",
      description: "Your feedback has been submitted for review.",
    });
  };

  const handleAddComment = (comment: string) => {
    toast({
      title: "Comment Added",
      description: "Your comment has been saved.",
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">Results</h2>
            <p className="text-sm text-muted-foreground">
              {task.goal} • {task.domain}
            </p>
          </div>
        </div>
        <Button onClick={onNewTask} variant="outline">
          Create New Task
        </Button>
      </div>

      {/* Output Comparison */}
      <OutputComparison
        beforeOutput={results.beforeOutput}
        afterOutput={results.afterOutput}
      />

      {/* Validation Summary */}
      <ValidationSummary
        rules={results.rules}
        accuracy={results.accuracy}
        iterations={results.iterations}
        iterationHistory={results.iterationHistory}
      />

      {/* Human Review */}
      <HumanReviewPanel
        onApprove={handleApprove}
        onRequestChanges={handleRequestChanges}
        onAddComment={handleAddComment}
      />

      {/* Metrics */}
      <MetricsPanel
        accuracy={results.accuracy}
        topViolatedRule={results.topViolatedRule}
        iterationCount={results.iterations}
      />
    </div>
  );
}
