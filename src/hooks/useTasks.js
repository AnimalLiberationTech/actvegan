import { useCallback, useState } from "react";
import { taskService } from "../services/taskService.js";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (scope = "mine") => {
    setLoading(true);
    setError(null);

    const myResult = scope === "mine" ? await taskService.getMyTasks() : null;
    if (myResult?.success && myResult.data.length > 0) {
      setTasks(myResult.data);
      setLoading(false);
      return myResult;
    }

    const result = await taskService.getTasks();

    if (result.success) {
      setTasks(result.data);
    } else {
      setError(myResult && !myResult.success ? myResult.error : result.error);
    }

    setLoading(false);
    return result;
  }, []);

  const createTask = useCallback(async (input) => {
    const result = await taskService.createTask(input);
    if (!result.success) {
      setError(result.error);
      return result;
    }

    await fetchTasks();
    return result;
  }, [fetchTasks]);

  const deleteTask = useCallback(async (id) => {
    const result = await taskService.deleteTask(id);
    if (result.success) {
      setTasks((current) => current.filter((task) => task.id !== id));
    } else {
      setError(result.error);
    }
    return result;
  }, []);

  const updateTask = useCallback(async (id, input) => {
    const result = await taskService.updateTask(id, input);
    if (!result.success) {
      setError(result.error);
      return result;
    }

    await fetchTasks();
    return result;
  }, [fetchTasks]);

  const toggleTask = useCallback(async (id) => {
    const result = await taskService.toggleTask(id);
    if (!result.success) {
      setError(result.error);
      return result;
    }

    await fetchTasks();
    return result;
  }, [fetchTasks]);

  const reorderTasks = useCallback(
    async (newTaskIds) => {
      const previousTasks = [...tasks];
      const taskMap = new Map(tasks.map((t) => [String(t.id), t]));
      const reordered = newTaskIds
        .map((id) => taskMap.get(String(id)))
        .filter(Boolean);
      for (const t of tasks) {
        if (!reordered.some((r) => String(r.id) === String(t.id))) {
          reordered.push(t);
        }
      }

      // Optimistic update
      setTasks(reordered);
      setError(null);

      const result = await taskService.reorderTasks(newTaskIds);
      if (!result.success) {
        // Rollback on failure
        setTasks(previousTasks);
        setError(result.error || "Failed to reorder tasks");
        return result;
      }

      if (result.data && result.data.length > 0) {
        setTasks(result.data);
      }
      return result;
    },
    [tasks]
  );

  return {
    tasks,
    setTasks,
    loading,
    error,
    setError,
    fetchTasks,
    createTask,
    deleteTask,
    updateTask,
    toggleTask,
    reorderTasks,
  };
}
