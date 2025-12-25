/**
 * Auto-generated API types from backend OpenAPI spec
 *
 * To regenerate: `bun run generate:types`
 * Requires backend running at http://localhost:8000
 *
 * This is currently a stub file - actual types will be generated
 * once the backend is running.
 */

// Stub exports to prevent import errors
export type ApiResponse<T = any> = T;
export type ApiError = {
  message: string;
  code?: string;
};

// Re-export common types that might be imported
export * from '../lib/supabase';
