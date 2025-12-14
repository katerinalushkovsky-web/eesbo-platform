export async function unwrapParams<T>(params: Promise<T>): Promise<T> {
  return await params
}

