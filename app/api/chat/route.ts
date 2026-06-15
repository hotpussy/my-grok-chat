import { streamText } from 'ai';
import { xai } from '@ai-sdk/xai';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: xai('grok-4'),
    messages,
    temperature: 0.7,
  });

  return result.toDataStreamResponse();
}
