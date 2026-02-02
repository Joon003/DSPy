import { useState } from "react";
import { CheckCircle2, XCircle, AlertCircle, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

interface Rule {
  name: string;
  passed: boolean;
  description?: string;
}

interface IterationDetail {
  iteration: number;
  output: string;
  score: number;
  violations: string[];
  accuracy: number;
}

interface ValidationSummaryProps {
  rules: Rule[];
  accuracy: number;
  iterations: number;
  iterationHistory?: IterationDetail[];
}

export function ValidationSummary({ rules, accuracy, iterations, iterationHistory }: ValidationSummaryProps) {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const passedRules = rules.filter((r) => r.passed);
  const failedRules = rules.filter((r) => !r.passed);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Validation Summary</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className={cn(
              "h-2.5 w-2.5 rounded-full",
              accuracy >= 80 ? "bg-success" : accuracy >= 50 ? "bg-warning" : "bg-destructive"
            )} />
            <span className="font-medium">{accuracy}% Accuracy</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {iterations} iteration{iterations !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Passed Rules */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-foreground">
              Passed Rules ({passedRules.length})
            </span>
          </div>
          <div className="space-y-2">
            {passedRules.length > 0 ? (
              passedRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-success mt-0.5 shrink-0" />
                  <span>{rule.name}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No rules passed</p>
            )}
          </div>
        </div>

        {/* Failed Rules */}
        <div className="rounded-lg border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-foreground">
              Failed Rules ({failedRules.length})
            </span>
          </div>
          <div className="space-y-2">
            {failedRules.length > 0 ? (
              failedRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <XCircle className="h-3.5 w-3.5 text-destructive mt-0.5 shrink-0" />
                  <span>{rule.name}</span>
                </div>
              ))
            ) : (
              <div className="flex items-center gap-2 text-sm text-success">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>All rules passed successfully</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Iteration History Dropdown */}
      {iterationHistory && iterationHistory.length > 0 && (
        <Collapsible open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between rounded-lg border border-border bg-card p-4 hover:bg-accent transition-colors cursor-pointer">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Iteration History ({iterationHistory.length} attempts)
                </span>
              </div>
              {isHistoryOpen ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <div className="mt-4 space-y-3">
              {iterationHistory.map((iteration) => (
                <div
                  key={iteration.iteration}
                  className="rounded-lg border border-border bg-card p-4 space-y-3"
                >
                  {/* Iteration Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">
                        Iteration {iteration.iteration}
                      </span>
                      <div className={cn(
                        "px-2 py-0.5 rounded text-xs font-medium",
                        iteration.accuracy >= 80
                          ? "bg-success/10 text-success"
                          : iteration.accuracy >= 50
                            ? "bg-warning/10 text-warning"
                            : "bg-destructive/10 text-destructive"
                      )}>
                        {iteration.accuracy}% Accuracy
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      Score: {iteration.score}
                    </span>
                  </div>

                  {/* Violations */}
                  {iteration.violations.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-xs font-medium text-muted-foreground">
                        Violations ({iteration.violations.length}):
                      </span>
                      <div className="space-y-1">
                        {iteration.violations.map((violation, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 text-xs text-destructive"
                          >
                            <XCircle className="h-3 w-3 mt-0.5 shrink-0" />
                            <span>{violation}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Output Preview */}
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-muted-foreground">Full Output:</span>
                    <div className="text-xs text-foreground bg-muted p-3 rounded max-h-96 overflow-y-auto whitespace-pre-wrap font-mono">
                      {iteration.output}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
