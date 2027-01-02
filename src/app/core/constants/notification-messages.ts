// src/app/core/constants/notification-messages.ts
export const NOTIFICATION_MESSAGES = {
  TASK: {
    CREATED: 'Task created successfully!',
    UPDATED: 'Task updated successfully!',
    DELETED: 'Task deleted successfully!',
    COMPLETED: 'Task completed successfully!',
    REOPENED: 'Task reopened successfully!',
    SAVED_WITH_TITLE: (title: string) => `Task "${title}" saved successfully!`,
  },
  PROJECT: {
    CREATED: 'Project created successfully!',
    UPDATED: 'Project updated successfully!',
    ARCHIVED: 'Project archived successfully!',
    DELETED: 'Project deleted successfully!',
  },
} as const;

export type TaskMessageKey = keyof typeof NOTIFICATION_MESSAGES.TASK;