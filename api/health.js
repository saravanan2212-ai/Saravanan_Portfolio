import { handleHealthRequest } from '../lib/ai-assistant.mjs';

export default async function handler(req, res) {
  await handleHealthRequest(req, res);
}
