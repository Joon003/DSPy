import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Zap } from "lucide-react";

interface WelcomeSectionProps {
  onCreateTask: () => void;
}

export function WelcomeSection({ onCreateTask }: WelcomeSectionProps) {
  return (
    <div className="text-center max-w-2xl mx-auto animate-fade-in">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-primary/10 text-accent-foreground text-sm font-medium mb-6">
        <Sparkles className="h-4 w-4" />
        Prompt-Free AI
      </div>

      {/* Headline */}
      <h1 className="text-4xl md:text-5xl font-semibold text-foreground tracking-tight mb-4">
        Describe your task.
        <br />
        <span className="text-muted-foreground">We handle the rest.</span>
      </h1>

      {/* Subheadline */}
      <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">
        No prompts, no rules, no guesswork. Our AI agent automatically generates, 
        validates, and optimizes outputs for reliable results.
      </p>

      {/* CTA */}
      <Button
        onClick={onCreateTask}
        size="lg"
        className="h-14 px-8 text-base font-medium"
      >
        Create New Task
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>

      {/* Features */}
      <div className="mt-16 grid gap-6 md:grid-cols-3 text-left">
        <div className="p-6 rounded-lg border border-border bg-card">
          <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">
            Automatic Optimization
          </h3>
          <p className="text-sm text-muted-foreground">
            AI iteratively improves outputs using synthetic rules and test cases.
          </p>
        </div>

        <div className="p-6 rounded-lg border border-border bg-card">
          <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center mb-4">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">
            Built-in Validation
          </h3>
          <p className="text-sm text-muted-foreground">
            Every output is validated against domain-specific compliance rules.
          </p>
        </div>

        <div className="p-6 rounded-lg border border-border bg-card">
          <div className="h-10 w-10 rounded-lg bg-accent flex items-center justify-center mb-4">
            <Zap className="h-5 w-5 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">
            Closed-Loop System
          </h3>
          <p className="text-sm text-muted-foreground">
            Continuous feedback loop ensures reliability and explainability.
          </p>
        </div>
      </div>
    </div>
  );
}
