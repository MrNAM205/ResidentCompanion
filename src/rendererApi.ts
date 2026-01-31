/**
 * Renderer Command Interface
 * Provides a clean API for sending input to Omni through IPC.
 */

export async function sendToOmni(input: string) {
  try {
    const result = await (window as any).api.invoke("omni:run", input);
    return result;
  } catch (err: any) {
    return { error: err.message || "Renderer API call failed" };
  }
}
