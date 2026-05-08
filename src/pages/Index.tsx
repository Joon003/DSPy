import { useState } from "react";
import { Link } from "react-router-dom";
import { WelcomeSection } from "@/components/WelcomeSection";
import { TaskCreation } from "@/components/TaskCreation";
import { ResultsView } from "@/components/ResultsView";
import { apiService, TaskRequest } from "@/services/api";
import { taskStorageService } from "@/services/taskStorage";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/Header";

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
  iterationHistory?: Array<{
    iteration: number;
    output: string;
    score: number;
    violations: string[];
    accuracy: number;
  }>;
}

// Process backend response and map to frontend format
const processBackendResponse = async (taskData: TaskData): Promise<ResultsData> => {
  const taskRequest: TaskRequest = {
    goal: taskData.goal,
    domain: taskData.domain,
    context: { text: taskData.context },
  };

  const response = await apiService.runAgent(taskRequest);

  const rules =
    response.violations.length > 0
      ? response.violations.map(v => ({ name: v, passed: false }))
      : [{ name: "All rules satisfied", passed: true }];

  return {
    beforeOutput: `Initial analysis for "${taskData.goal}"`,
    afterOutput: response.final_output,
    rules,
    accuracy: response.accuracy,
    iterations: response.iterations,
    topViolatedRule: response.violations[0] || null,
    iterationHistory: response.iteration_history || [],
  };
};

const Index = () => {
  const [view, setView] = useState<View>("welcome");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTask, setCurrentTask] = useState<TaskData | null>(null);
  const [results, setResults] = useState<ResultsData | null>(null);
  const { toast } = useToast();

  const handleCreateTask = () => {
    setView("create");
  };

  const handleSubmitTask = async (task: TaskData) => {
    setIsLoading(true);
    setCurrentTask(task);

    try {
      const agentResults = await processBackendResponse(task);
      setResults(agentResults);

      // Save task to history
      taskStorageService.saveTask({
        id: crypto.randomUUID(),
        goal: task.goal,
        domain: task.domain,
        context: task.context,
        final_output: agentResults.afterOutput,
        accuracy: agentResults.accuracy,
        iterations: agentResults.iterations,
        violations: agentResults.topViolatedRule ? [agentResults.topViolatedRule] : [],
        timestamp: Date.now(),
        iteration_history: agentResults.iterationHistory,
      });

      setView("results");
      toast({
        title: "Task completed",
        description: "Your content has been generated successfully.",
      });
    } catch (error) {
      console.error("Error running AI agent:", error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate content. Please ensure the backend server is running.",
        variant: "destructive",
      });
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
      <Header />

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
      <footer className="border-t border-border mt-auto bg-card/30">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col gap-6">
            {/* Descriptive Line */}
            <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto">
              A prompt-free AI system powered by synthetic rules, automatic test cases, and closed-loop optimization.
            </p>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Architecture
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>

            {/* Version & Copyright */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-muted-foreground/60">
              <span>© 2026 Prompt-Free AI Agent</span>
              <span className="hidden sm:block">•</span>
              <span>MVP v1.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
