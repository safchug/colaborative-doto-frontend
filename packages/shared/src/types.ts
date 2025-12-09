/**
 * Common types shared across web and mobile apps
 */

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export type TaskStatus = "pending" | "in-progress" | "completed" | "archived";

export interface TaskFilter {
  status?: TaskStatus;
  userId?: string;
  search?: string;
}
