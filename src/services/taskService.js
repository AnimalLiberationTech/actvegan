import { taskAPI } from "./api.js";
import {
  createTask,
  toTaskCreatePayload,
  toTaskUpdatePayload,
} from "../models/Task.js";

export const taskService = {
  async getTasks() {
    const result = await taskAPI.getTasks();
    if (!result.success) return result;

    return { success: true, data: result.data.map(createTask) };
  },

  async getMyTasks() {
    const result = await taskAPI.getMyTasks();
    if (!result.success) return result;

    return { success: true, data: result.data.map(createTask) };
  },

  async reorderTasks(taskIds) {
    const result = await taskAPI.reorderMyTasks(taskIds);
    if (!result.success) return result;

    return { success: true, data: result.data.map(createTask) };
  },

  async createTask(input) {
    const result = await taskAPI.createTask(toTaskCreatePayload(input));
    if (!result.success) return result;

    return { success: true, data: createTask(result.data) };
  },

  deleteTask(id) {
    return taskAPI.deleteTask(id);
  },

  async updateTask(id, input) {
    const payload = toTaskUpdatePayload(input);
    const result = await taskAPI.updateTask(
      id,
      payload.title,
      payload.description,
      payload.priority
    );
    if (!result.success) return result;

    return { success: true, data: createTask(result.data) };
  },

  async toggleTask(id) {
    const result = await taskAPI.toggleTask(id);
    if (!result.success) return result;

    return { success: true, data: createTask(result.data) };
  },

  /** Call POST /tasks/build and return raw LLM task drafts (not yet persisted). */
  async buildTasks(text) {
    const result = await taskAPI.buildTasks(text);
    if (!result.success) return result;
    // Map each draft through createTask so the shape is consistent with the rest of the app
    return { success: true, data: result.data.map(createTask) };
  },

  /** POST a list of task drafts to /tasks/ sequentially, returning all created tasks. */
  async commitBuiltTasks(drafts) {
    const created = [];
    for (const draft of drafts) {
      const result = await taskAPI.createTask(toTaskCreatePayload(draft));
      if (!result.success) return { success: false, error: result.error, created };
      created.push(createTask(result.data));
    }
    return { success: true, data: created };
  },
};
