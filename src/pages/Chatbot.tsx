import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { apiService, TaskRequest } from "@/services/api";
import { taskStorageService } from "@/services/taskStorage";
import { useToast } from "@/hooks/use-toast";
import { Send, Bot, User, Sparkles, RefreshCw, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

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

type ConversationStep = "goal" | "domain" | "context" | "processing" | "complete";

interface Message {
  id: string;
  type: "bot" | "user";
  content: string;
  timestamp: number;
}

interface CollectedData {
  goal: string;
  domain: string;
  context: string;
}

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "👋 Hi! I'll help you create a task. First, what's your task goal?",
      timestamp: Date.now(),
    },
  ]);
  const [currentStep, setCurrentStep] = useState<ConversationStep>("goal");
  const [userInput, setUserInput] = useState("");
  const [collectedData, setCollectedData] = useState<CollectedData>({
    goal: "",
    domain: "",
    context: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (type: "bot" | "user", content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      type,
      content,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const handleDomainSelection = (domain: string) => {
    const selectedDomain = DOMAINS.find((d) => d.value === domain);
    if (!selectedDomain) return;

    addMessage("user", selectedDomain.label);
    setCollectedData((prev) => ({ ...prev, domain }));
    
    setTimeout(() => {
      addMessage(
        "bot",
        "Great! Now, please provide any context or details that will help me understand your task better."
      );
      setCurrentStep("context");
    }, 500);
  };

  const processWithAI = async () => {
    setIsProcessing(true);
    setCurrentStep("processing");
    
    addMessage(
      "bot",
      "🔄 Processing your request with the AI agent... This may take a moment."
    );

    try {
      const taskRequest: TaskRequest = {
        goal: collectedData.goal,
        domain: collectedData.domain,
        context: { text: collectedData.context },
      };

      const response = await apiService.runAgent(taskRequest);

      // Save to history
      taskStorageService.saveTask({
        id: crypto.randomUUID(),
        goal: collectedData.goal,
        domain: collectedData.domain,
        context: collectedData.context,
        final_output: response.final_output,
        accuracy: response.accuracy,
        iterations: response.iterations,
        violations: response.violations,
        timestamp: Date.now(),
        iteration_history: response.iteration_history,
      });

      // Show results
      setTimeout(() => {
        addMessage(
          "bot",
          `✅ **Task Complete!**\n\n**Generated Output:**\n${response.final_output}\n\n**Performance Metrics:**\n• Accuracy: ${response.accuracy}%\n• Iterations: ${response.iterations}\n• Violations: ${response.violations.length > 0 ? response.violations.join(", ") : "None"}`
        );
        setCurrentStep("complete");
        setIsProcessing(false);

        toast({
          title: "Task completed",
          description: "Your content has been generated successfully.",
        });
      }, 1000);
    } catch (error) {
      console.error("Error running AI agent:", error);
      addMessage(
        "bot",
        "❌ Sorry, I encountered an error while processing your request. Please make sure the backend server is running and try again."
      );
      setCurrentStep("complete");
      setIsProcessing(false);

      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate content.",
        variant: "destructive",
      });
    }
  };

  const handleSendMessage = () => {
    if (!userInput.trim() || isProcessing) return;

    const trimmedInput = userInput.trim();
    addMessage("user", trimmedInput);
    setUserInput("");

    if (currentStep === "goal") {
      setCollectedData((prev) => ({ ...prev, goal: trimmedInput }));
      
      setTimeout(() => {
        addMessage(
          "bot",
          "Perfect! Which domain does this task belong to? Please select one:"
        );
        setCurrentStep("domain");
      }, 500);
    } else if (currentStep === "context") {
      setCollectedData((prev) => ({ ...prev, context: trimmedInput }));
      
      setTimeout(() => {
        processWithAI();
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "1",
        type: "bot",
        content: "👋 Hi! I'll help you create a task. First, what's your task goal?",
        timestamp: Date.now(),
      },
    ]);
    setCurrentStep("goal");
    setUserInput("");
    setCollectedData({ goal: "", domain: "", context: "" });
    setIsProcessing(false);
  };

  const goBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="p-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-primary hover:underline text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
      </header>

      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg overflow-hidden">
                <img src="/logo.png" alt="DSPy Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-foreground text-sm">DSPy- Beyond Prompting</span>
                <span className="text-[10px] text-muted-foreground hidden sm:block">Conversational AI Assistant</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentStep === "complete" && (
              <Button onClick={handleReset} variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                New Chat
              </Button>
            )}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-border">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-muted-foreground">System Active</span>
            </div>
            <button className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-accent transition-colors">
              <span className="text-xs font-medium text-muted-foreground">U</span>
            </button>
          </div>
        </div>
      </header>

      {/* Chat Container */}
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        <Card className="h-[calc(100vh-180px)] flex flex-col bg-card/50 backdrop-blur-sm">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.type === "bot" && (
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                )}
                
                <div
                  className={`max-w-[80%] rounded-lg px-4 py-3 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>

                {message.type === "user" && (
                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}

            {/* Domain Selection Buttons */}
            {currentStep === "domain" && (
              <div className="flex flex-wrap gap-2 ml-11">
                {DOMAINS.map((domain) => (
                  <Button
                    key={domain.value}
                    onClick={() => handleDomainSelection(domain.value)}
                    variant="outline"
                    size="sm"
                    className="hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {domain.label}
                  </Button>
                ))}
              </div>
            )}

            {/* Processing Indicator */}
            {currentStep === "processing" && (
              <div className="flex gap-3 justify-start">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                </div>
                <div className="bg-muted rounded-lg px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "0s" }} />
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "0.2s" }} />
                      <div className="h-2 w-2 rounded-full bg-foreground/40 animate-bounce" style={{ animationDelay: "0.4s" }} />
                    </div>
                    <span className="text-sm text-muted-foreground">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          {currentStep !== "domain" && currentStep !== "complete" && (
            <div className="border-t border-border p-4">
              <div className="flex gap-2">
                <Input
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={
                    currentStep === "goal"
                      ? "Type your task goal here..."
                      : currentStep === "context"
                      ? "Provide context or details..."
                      : "Type your message..."
                  }
                  disabled={isProcessing}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim() || isProcessing}
                  size="icon"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
};

export default Chatbot;
