const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface TaskRequest {
  goal: string;
  domain: string;
  context: {
    text: string;
  };
}

export interface AgentResponse {
  task_id: string;
  final_output: string;
  accuracy: number;
  iterations: number;
  violations: string[];
  iteration_history?: Array<{
    iteration: number;
    output: string;
    score: number;
    violations: string[];
    accuracy: number;
  }>;
}

class ApiService {
  async runAgent(task: TaskRequest): Promise<AgentResponse> {
    const response = await fetch(`${API_BASE_URL}/agent/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        goal: task.goal,
        domain: task.domain,
        input_context: task.context.text,
      }),
    });

    if (!response.ok) {
      throw new Error("Backend request failed");
    }

    return response.json();
  }
}

export const apiService = new ApiService();
