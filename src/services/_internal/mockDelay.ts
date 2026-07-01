const MOCK_DELAY_MS = 50;

export function mockDelay(ms = MOCK_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockResolve<T>(data: T, ms = MOCK_DELAY_MS): Promise<T> {
  await mockDelay(ms);
  return structuredClone(data);
}
