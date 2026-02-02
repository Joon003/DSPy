export interface StoredTask {
    id: string;
    goal: string;
    domain: string;
    context: string;
    final_output: string;
    accuracy: number;
    iterations: number;
    violations: string[];
    timestamp: number; // Unix timestamp
    iteration_history?: Array<{
        iteration: number;
        output: string;
        score: number;
        violations: string[];
        accuracy: number;
    }>;
}

const STORAGE_KEY = 'dspy_task_history';

class TaskStorageService {
    // Get all tasks sorted by most recent first
    getAllTasks(): StoredTask[] {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) return [];
            const tasks: StoredTask[] = JSON.parse(data);
            return tasks.sort((a, b) => b.timestamp - a.timestamp);
        } catch (error) {
            console.error('Error reading task history:', error);
            return [];
        }
    }

    // Get a single task by ID
    getTaskById(id: string): StoredTask | null {
        const tasks = this.getAllTasks();
        return tasks.find(task => task.id === id) || null;
    }

    // Save a new task
    saveTask(task: StoredTask): void {
        try {
            const tasks = this.getAllTasks();
            tasks.push(task);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error('Error saving task:', error);
            throw new Error('Failed to save task to history');
        }
    }

    // Delete a task by ID
    deleteTask(id: string): void {
        try {
            const tasks = this.getAllTasks();
            const filteredTasks = tasks.filter(task => task.id !== id);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTasks));
        } catch (error) {
            console.error('Error deleting task:', error);
            throw new Error('Failed to delete task');
        }
    }

    // Clear all tasks
    clearAllTasks(): void {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.error('Error clearing tasks:', error);
            throw new Error('Failed to clear task history');
        }
    }

    // Get task count
    getTaskCount(): number {
        return this.getAllTasks().length;
    }
}

export const taskStorageService = new TaskStorageService();
