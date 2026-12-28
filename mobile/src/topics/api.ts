// Proposed contract: confirm it with the backend team.
// GET /topics returns the topics for the signed-in student's class.
export type Topic = { id: string; name: string; description: string; available: boolean };

export const TOPICS_PATH = '/topics';
