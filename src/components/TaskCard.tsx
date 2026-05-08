import { StoredTask } from "@/services/taskStorage";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Clock, Target, AlertCircle } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface TaskCardProps {
    task: StoredTask;
    onDelete: (id: string) => void;
    onClick: (task: StoredTask) => void;
}

const formatTimestamp = (timestamp: number): string => {
    const now = Date.now();
    const diff = now - timestamp;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
};

const getAccuracyColor = (accuracy: number): string => {
    if (accuracy >= 95) return 'bg-green-500/10 text-green-700 border-green-500/20';
    if (accuracy >= 80) return 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20';
    return 'bg-red-500/10 text-red-700 border-red-500/20';
};

export const TaskCard = ({ task, onDelete, onClick }: TaskCardProps) => {
    return (
        <Card
            className="p-6 hover:shadow-md transition-all cursor-pointer border-border bg-card"
            onClick={() => onClick(task)}
        >
            <div className="flex justify-between items-start gap-4">
                <div className="flex-1 space-y-3">
                    {/* Goal */}
                    <div>
                        <h3 className="font-semibold text-foreground text-lg line-clamp-2">
                            {task.goal}
                        </h3>
                    </div>

                    {/* Domain Badge */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="bg-primary/5 border-primary/20">
                            <Target className="h-3 w-3 mr-1" />
                            {task.domain}
                        </Badge>

                        {/* Accuracy Badge */}
                        <Badge
                            variant="outline"
                            className={`font-semibold border ${getAccuracyColor(task.accuracy)}`}
                        >
                            {task.accuracy}% Accuracy
                        </Badge>

                        {/* Iterations */}
                        <span className="text-xs text-muted-foreground">
                            {task.iterations} iteration{task.iterations !== 1 ? 's' : ''}
                        </span>
                    </div>

                    {/* Violations if any */}
                    {task.violations && task.violations.length > 0 && (
                        <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <AlertCircle className="h-4 w-4 mt-0.5 text-amber-500 flex-shrink-0" />
                            <span className="line-clamp-1">
                                {task.violations.length} violation{task.violations.length !== 1 ? 's' : ''} detected
                            </span>
                        </div>
                    )}

                    {/* Timestamp */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{formatTimestamp(task.timestamp)}</span>
                    </div>
                </div>

                {/* Delete Button */}
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent card click
                            }}
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Delete Task</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to delete this task? This action cannot be undone.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(task.id);
                                }}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                                Delete
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </Card>
    );
};
