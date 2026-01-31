console.log("Renderer loaded");

// Basic connectivity test to ensure preload bridge works
async function testConnection() {
  const result = await (window as any).api.ping();
  console.log("Ping result:", result);
}

testConnection();
