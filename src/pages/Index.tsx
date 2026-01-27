import { useState } from "react";
import { WelcomeSection } from "@/components/WelcomeSection";
import { TaskCreation } from "@/components/TaskCreation";
import { ResultsView } from "@/components/ResultsView";

type View = "welcome" | "create" | "results";

interface TaskData {
  goal: string;
  domain: string;
  context: string;
}

interface ResultsData {
  beforeOutput: string;
  afterOutput: string;
  rules: { name: string; passed: boolean }[];
  accuracy: number;
  iterations: number;
  topViolatedRule: string | null;
}

// Simulated AI agent response
const simulateAIAgent = async (task: TaskData): Promise<ResultsData> => {
  await new Promise((resolve) => setTimeout(resolve, 2500));

  const domainRules: Record<string, { name: string; passed: boolean }[]> = {
    marketing: [
      { name: "Brand voice consistency", passed: true },
      { name: "Call-to-action clarity", passed: true },
      { name: "Target audience alignment", passed: true },
      { name: "Compliance with advertising standards", passed: true },
      { name: "SEO keyword integration", passed: false },
    ],
    finance: [
      { name: "Regulatory compliance (SEC)", passed: true },
      { name: "Numerical accuracy", passed: true },
      { name: "Risk disclosure requirements", passed: true },
      { name: "Professional tone", passed: true },
      { name: "Data privacy compliance", passed: true },
    ],
    legal: [
      { name: "Jurisdictional accuracy", passed: true },
      { name: "Citation format compliance", passed: true },
      { name: "Client confidentiality", passed: true },
      { name: "Ethical guidelines adherence", passed: false },
      { name: "Plain language requirements", passed: true },
    ],
    healthcare: [
      { name: "HIPAA compliance", passed: true },
      { name: "Medical terminology accuracy", passed: true },
      { name: "Patient safety guidelines", passed: true },
      { name: "Evidence-based content", passed: true },
      { name: "Accessibility standards", passed: true },
    ],
    technology: [
      { name: "Technical accuracy", passed: true },
      { name: "Security best practices", passed: true },
      { name: "Code documentation standards", passed: true },
      { name: "API specification compliance", passed: false },
      { name: "Performance considerations", passed: true },
    ],
    education: [
      { name: "Learning objectives alignment", passed: true },
      { name: "Age-appropriate content", passed: true },
      { name: "Accessibility compliance", passed: true },
      { name: "Assessment criteria clarity", passed: true },
      { name: "Source citation standards", passed: true },
    ],
    hr: [
      { name: "Employment law compliance", passed: true },
      { name: "Non-discriminatory language", passed: true },
      { name: "Company policy alignment", passed: true },
      { name: "Confidentiality requirements", passed: true },
      { name: "Benefits accuracy", passed: false },
    ],
    operations: [
      { name: "Process efficiency standards", passed: true },
      { name: "Safety protocol compliance", passed: true },
      { name: "Quality assurance guidelines", passed: true },
      { name: "Resource optimization", passed: true },
      { name: "Timeline feasibility", passed: true },
    ],
  };

  const rules = domainRules[task.domain] || domainRules.marketing;
  const passedCount = rules.filter((r) => r.passed).length;
  const accuracy = Math.round((passedCount / rules.length) * 100);
  const failedRules = rules.filter((r) => !r.passed);
  const topViolatedRule = failedRules.length > 0 ? failedRules[0].name : null;

  const beforeOutput = `Based on your task goal: "${task.goal}"

Initial Analysis:
The system has processed your input context and generated a preliminary response. This initial output addresses the core requirements but has not yet been optimized for domain-specific compliance rules.

Key Points:
• The content addresses the primary objective
• Basic structure and formatting applied
• Domain context has been considered
• Additional refinement recommended

Note: This version may contain areas that need improvement based on ${task.domain} industry standards and best practices.`;

  const afterOutput = `Based on your task goal: "${task.goal}"

Optimized Output:
After ${Math.floor(Math.random() * 3) + 2} optimization iterations, the AI agent has refined the output to meet domain-specific requirements and compliance standards.

Key Improvements Applied:
• Enhanced clarity and professional tone for ${task.domain} context
• Validated against ${rules.length} domain-specific rules
• Optimized structure for better readability
• Ensured compliance with industry standards
• Applied best practices for ${task.domain} communications

Summary:
This output has been automatically validated and optimized. ${accuracy >= 80 ? "All critical requirements have been met." : "Some areas may require human review."} The closed-loop system has iterated to maximize accuracy while maintaining the original intent of your task.

Context Integration:
${task.context.substring(0, 200)}${task.context.length > 200 ? "..." : ""}`;

  return {
    beforeOutput,
    afterOutput,
    rules,
    accuracy,
    iterations: Math.floor(Math.random() * 3) + 2,
    topViolatedRule,
  };
};

const Index = () => {
  const [view, setView] = useState<View>("welcome");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTask, setCurrentTask] = useState<TaskData | null>(null);
  const [results, setResults] = useState<ResultsData | null>(null);

  const handleCreateTask = () => {
    setView("create");
  };

  const handleSubmitTask = async (task: TaskData) => {
    setIsLoading(true);
    setCurrentTask(task);

    try {
      const agentResults = await simulateAIAgent(task);
      setResults(agentResults);
      setView("results");
    } catch (error) {
      console.error("Error running AI agent:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setView("create");
  };

  const handleNewTask = () => {
    setCurrentTask(null);
    setResults(null);
    setView("create");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-semibold text-sm">AI</span>
            </div>
            <span className="font-semibold text-foreground">Prompt-Free Agent</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Documentation
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Examples
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
              Support
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 md:py-20">
        {view === "welcome" && <WelcomeSection onCreateTask={handleCreateTask} />}

        {view === "create" && (
          <div className="max-w-2xl mx-auto">
            <TaskCreation onSubmit={handleSubmitTask} isLoading={isLoading} />
          </div>
        )}

        {view === "results" && currentTask && results && (
          <div className="max-w-4xl mx-auto">
            <ResultsView
              task={currentTask}
              results={results}
              onBack={handleBack}
              onNewTask={handleNewTask}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2026 Prompt-Free AI Agent. Built for reliable, explainable AI.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
