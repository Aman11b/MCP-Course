# CreatorOps LangChain agent

Start the authenticated [CreatorOps server](../01-creatorops-server/README.md) in another terminal with `npm run start:http`.

Capture a read JWT from the server folder with `$env:CREATOROPS_READ_TOKEN = npm run --silent token -- read` in PowerShell. In the same terminal, switch to this folder and set `GEMINI_API_KEY` in your local `.env`. Use `.env.example` as the template if you are setting it up for the first time. [Google AI Studio API keys](https://aistudio.google.com/api-keys)

The default is `gemini-3.5-flash-lite`. To use the other Flash-Lite model, set `GEMINI_MODEL=gemini-3.1-flash-lite`. Both support function calling and have free-tier text usage for eligible projects. The five-day scenario usually takes around three model requests, and your active limits depend on the AI Studio project. [Gemini pricing](https://aistudio.google.com/docs/pricing#gemini-3.5-flash-lite) · [Active rate limits](https://aistudio.google.com/rate-limit)

```sh
npm ci
npm run typecheck
npm start
```

The agent is asked to pick a backend video that fits five days. It prints the discovered tools, the tool-result trace, any launch briefs it retrieved, and its recommendation. Check the two successful tool results and compare the recommendation with the brief before recording.

[LangChain MCP integration](https://docs.langchain.com/oss/javascript/langchain/mcp) · [LangChain ChatGoogle](https://docs.langchain.com/oss/javascript/integrations/chat/google)
