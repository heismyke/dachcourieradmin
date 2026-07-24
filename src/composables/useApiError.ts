export const useApiError = () => ({
  messageFromError: (error: unknown) => (error instanceof Error ? error.message : 'Request failed'),
})
