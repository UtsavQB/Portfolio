async function listAllModels() {
  const apiKey = process.env.VITE_GEMINI_API_KEY;
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

  console.log("Listing available models...");
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.models) {
      console.log("Available Models:");
      data.models.forEach((m: any) => {
        console.log(`- ${m.name} (${m.displayName})`);
      });
    } else {
      console.log("No models found in response:", JSON.stringify(data, null, 2));
    }
  } catch (error: any) {
    console.error("Failed to list models:", error.message);
  }
}

listAllModels();
