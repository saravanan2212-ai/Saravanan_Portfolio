import { handleChatRequest } from '../lib/ai-assistant.mjs';

export default async function handler(req, res) {
  await handleChatRequest(req, res);
}
