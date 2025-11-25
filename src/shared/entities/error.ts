export interface ErrorObject {
  status: number;
  message: string;
  data: {
    error: string;
    action?: string;
  };
}