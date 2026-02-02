import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { taskStorageService, StoredTask } from "@/services/taskStorage";
import { TaskCard } from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, FileText, Trash2 } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const Tasks = () => {
    const [tasks, setTasks] = useState<StoredTask[]>(taskStorageService.getAllTasks());
    const [selectedTask, setSelectedTask] = useState<StoredTask | null>(null);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const { toast } = useToast();
    const navigate = useNavigate();

    const handleDelete = (id: string) => {
        try {
            taskStorageService.deleteTask(id);
            setTasks(taskStorageService.getAllTasks());
            toast({
                title: "Task deleted",
                description: "The task has been removed from history.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to delete task. Please try again.",
                variant: "destructive",
            });
        }
    };

    const handleTaskClick = (task: StoredTask) => {
        setSelectedTask(task);
        setDetailsOpen(true);
    };

    const handleClearAll = () => {
        try {
            taskStorageService.clearAllTasks();
            setTasks([]);
            toast({
                title: "All tasks cleared",
                description: "Task history has been cleared successfully.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to clear tasks. Please try again.",
                variant: "destructive",
            });
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-lg overflow-hidden">
                                <img src="/logo.png" alt="DSPy Logo" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-semibold text-foreground text-sm">DSPy- Beyond Prompting</span>
                                <span className="text-[10px] text-muted-foreground hidden sm:block">Rule-Driven • Automatically Optimized</span>
                            </div>
                        </Link>
                    </div>

                    <nav className="hidden lg:flex items-center gap-6 text-sm">
                        <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                            Dashboard
                        </Link>
                        <Link to="/tasks" className="text-foreground font-medium hover:text-primary transition-colors">
                            Tasks
                        </Link>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                            Metrics
                        </a>
                        <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                            Documentation
                        </a>
                    </nav>

                    <div className="flex items-center gap-4">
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

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Page Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => navigate("/")}
                                    className="h-8 w-8"
                                >
                                    <ArrowLeft className="h-4 w-4" />
                                </Button>
                                <h1 className="text-3xl font-bold text-foreground">Task History</h1>
                            </div>
                            <p className="text-muted-foreground ml-11">
                                View and manage all your completed tasks
                            </p>
                        </div>

                        {tasks.length > 0 && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleClearAll}
                                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Clear All
                            </Button>
                        )}
                    </div>

                    {/* Task Count */}
                    {tasks.length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4" />
                            <span>
                                {tasks.length} task{tasks.length !== 1 ? 's' : ''} in history
                            </span>
                        </div>
                    )}

                    {/* Tasks List */}
                    {tasks.length === 0 ? (
                        <Card className="p-12 text-center">
                            <div className="flex flex-col items-center gap-4">
                                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                                    <FileText className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-foreground text-lg mb-2">
                                        No tasks yet
                                    </h3>
                                    <p className="text-muted-foreground mb-6">
                                        Your completed tasks will appear here
                                    </p>
                                    <Button onClick={() => navigate("/")}>
                                        Create Your First Task
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ) : (
                        <div className="space-y-4">
                            {tasks.map((task) => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onDelete={handleDelete}
                                    onClick={handleTaskClick}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Task Details Dialog */}
            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                    {selectedTask && (
                        <>
                            <DialogHeader>
                                <DialogTitle className="text-xl pr-8">{selectedTask.goal}</DialogTitle>
                                <DialogDescription className="flex items-center gap-2 flex-wrap pt-2">
                                    <Badge variant="outline" className="bg-primary/5 border-primary/20">
                                        {selectedTask.domain}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className={`font-semibold border ${selectedTask.accuracy >= 95
                                                ? 'bg-green-500/10 text-green-700 border-green-500/20'
                                                : selectedTask.accuracy >= 80
                                                    ? 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20'
                                                    : 'bg-red-500/10 text-red-700 border-red-500/20'
                                            }`}
                                    >
                                        {selectedTask.accuracy}% Accuracy
                                    </Badge>
                                    <span className="text-xs text-muted-foreground">
                                        {selectedTask.iterations} iteration{selectedTask.iterations !== 1 ? 's' : ''}
                                    </span>
                                </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-6 mt-4">
                                {/* Context */}
                                <div>
                                    <h3 className="font-semibold text-sm text-foreground mb-2">Context</h3>
                                    <p className="text-sm text-muted-foreground">{selectedTask.context}</p>
                                </div>

                                <Separator />

                                {/* Final Output */}
                                <div>
                                    <h3 className="font-semibold text-sm text-foreground mb-2">Final Output</h3>
                                    <div className="bg-muted/50 p-4 rounded-lg text-sm">
                                        {selectedTask.final_output}
                                    </div>
                                </div>

                                {/* Violations */}
                                {selectedTask.violations.length > 0 && (
                                    <>
                                        <Separator />
                                        <div>
                                            <h3 className="font-semibold text-sm text-foreground mb-2 text-amber-600">
                                                Violations Detected
                                            </h3>
                                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                                {selectedTask.violations.map((violation, idx) => (
                                                    <li key={idx}>{violation}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </>
                                )}

                                {/* Iteration History */}
                                {selectedTask.iteration_history && selectedTask.iteration_history.length > 0 && (
                                    <>
                                        <Separator />
                                        <div>
                                            <h3 className="font-semibold text-sm text-foreground mb-3">
                                                Iteration History ({selectedTask.iteration_history.length})
                                            </h3>
                                            <Accordion type="single" collapsible className="w-full">
                                                {selectedTask.iteration_history.map((iter) => (
                                                    <AccordionItem key={iter.iteration} value={`iter-${iter.iteration}`}>
                                                        <AccordionTrigger className="text-sm">
                                                            <div className="flex items-center gap-3 flex-1">
                                                                <span className="font-medium">Iteration {iter.iteration}</span>
                                                                <Badge
                                                                    variant="outline"
                                                                    className={`text-xs ${iter.accuracy >= 95
                                                                            ? 'bg-green-500/10 text-green-700'
                                                                            : iter.accuracy >= 80
                                                                                ? 'bg-yellow-500/10 text-yellow-700'
                                                                                : 'bg-red-500/10 text-red-700'
                                                                        }`}
                                                                >
                                                                    {iter.accuracy}%
                                                                </Badge>
                                                                {iter.violations.length > 0 && (
                                                                    <span className="text-xs text-muted-foreground">
                                                                        {iter.violations.length} violation{iter.violations.length !== 1 ? 's' : ''}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </AccordionTrigger>
                                                        <AccordionContent>
                                                            <div className="space-y-3 pt-2">
                                                                <div className="bg-muted/50 p-3 rounded text-sm">
                                                                    {iter.output}
                                                                </div>
                                                                {iter.violations.length > 0 && (
                                                                    <div className="text-xs text-muted-foreground">
                                                                        <span className="font-medium">Violations:</span>{' '}
                                                                        {iter.violations.join(', ')}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </AccordionContent>
                                                    </AccordionItem>
                                                ))}
                                            </Accordion>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Tasks;
