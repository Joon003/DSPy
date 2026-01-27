import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight, Sparkles } from "lucide-react";

const DOMAINS = [
  { value: "marketing", label: "Marketing" },
  { value: "finance", label: "Finance" },
  { value: "legal", label: "Legal" },
  { value: "healthcare", label: "Healthcare" },
  { value: "technology", label: "Technology" },
  { value: "education", label: "Education" },
  { value: "hr", label: "Human Resources" },
  { value: "operations", label: "Operations" },
];

interface TaskCreationProps {
  onSubmit: (task: { goal: string; domain: string; context: string }) => void;
  isLoading?: boolean;
}

export function TaskCreation({ onSubmit, isLoading }: TaskCreationProps) {
  const [goal, setGoal] = useState("");
  const [domain, setDomain] = useState("");
  const [context, setContext] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal && domain && context) {
      onSubmit({ goal, domain, context });
    }
  };

  const isValid = goal.trim() && domain && context.trim();

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Create New Task
        </h2>
        <p className="text-muted-foreground">
          Define your task and let the AI agent handle the rest. No prompts needed.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="goal" className="text-sm font-medium">
            Task Goal
          </Label>
          <Input
            id="goal"
            placeholder="e.g., Write a professional email response to a client complaint"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="h-12"
          />
          <p className="text-xs text-muted-foreground">
            Describe what you want to achieve in one sentence
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="domain" className="text-sm font-medium">
            Domain
          </Label>
          <Select value={domain} onValueChange={setDomain}>
            <SelectTrigger id="domain" className="h-12 bg-background">
              <SelectValue placeholder="Select a domain" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              {DOMAINS.map((d) => (
                <SelectItem key={d.value} value={d.value}>
                  {d.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Choose the context that best fits your task
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="context" className="text-sm font-medium">
            Input Context
          </Label>
          <Textarea
            id="context"
            placeholder="Provide any relevant information, data, or context that the AI should consider..."
            value={context}
            onChange={(e) => setContext(e.target.value)}
            className="min-h-[180px] resize-none"
          />
          <p className="text-xs text-muted-foreground">
            Include details, examples, or constraints for better results
          </p>
        </div>

        <div className="pt-4">
          <Button
            type="submit"
            disabled={!isValid || isLoading}
            className="h-12 px-8 text-base font-medium"
          >
            {isLoading ? (
              <>
                <Sparkles className="mr-2 h-5 w-5 animate-pulse" />
                Running AI Agent...
              </>
            ) : (
              <>
                Run AI Agent
                <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
