/**
 * Renderer Apex API
 * Provides a clean interface for sending input to the Apex Loop.
 */

export async function sendToApex(input: string) {
  try {
    const result = await (window as any).api.invoke("omni:apex", input);
    return result;
  } catch (err: any) {
    return { error: err.message || "Renderer Apex API call failed" };
  }
}
