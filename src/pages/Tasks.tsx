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
import Header from "@/components/Header";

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
            <Header />

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Page Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
                            <p className="text-muted-foreground text-sm">Manage your task history and details here.</p>
                        </div>
                        <Button variant="destructive" onClick={handleClearAll}>
                            Clear All Tasks
                        </Button>
                    </div>

                    <Separator />

                    {tasks.length === 0 ? (
                        <div className="text-center text-muted-foreground">
                            <p>No tasks found. Start by creating a new task!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {tasks.map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onClick={() => handleTaskClick(task)}
                                    onDelete={() => handleDelete(task.id)}
                                />
                            ))}
                        </div>
                    )}

                    <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Task Details</DialogTitle>
                                <DialogDescription>
                                    View the details of your selected task below.
                                </DialogDescription>
                            </DialogHeader>
                            {selectedTask && (
                                <div className="space-y-4">
                                    <p><strong>Goal:</strong> {selectedTask.goal}</p>
                                    <p><strong>Domain:</strong> {selectedTask.domain}</p>
                                    <p><strong>Context:</strong> {selectedTask.context}</p>
                                    <p><strong>Final Output:</strong> {selectedTask.final_output}</p>
                                    <p><strong>Accuracy:</strong> {selectedTask.accuracy}%</p>
                                    <p><strong>Iterations:</strong> {selectedTask.iterations}</p>
                                    <p><strong>Violations:</strong> {selectedTask.violations.join(', ') || 'None'}</p>
                                </div>
                            )}
                        </DialogContent>
                    </Dialog>
                </div>
            </main>
        </div>
    );
};

export default Tasks;
