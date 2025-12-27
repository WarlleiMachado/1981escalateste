import { AppointmentTopic } from '@/types/agenda';

// Stubbed service since @google/genai might not be installed in target env yet.
// If user wants AI features, we will need to install the package and configure API key.
export async function suggestService(userInput: string, services: AppointmentTopic[]): Promise<string | null> {
    console.log("Mock AI Suggestion for:", userInput);
    // Simulate latency
    await new Promise(r => setTimeout(r, 1000));
    return null;
}
