# LangGraph Learning Project

A single TypeScript project for learning LangGraph incrementally. Every lesson lives in its own `tutorials/tutorial-N/` folder. Shared configuration, state primitives, and the OpenRouter model factory live under `src/`.

## Requirements

- Node.js 20+
- npm
- An OpenRouter API key with access to `deepseek/deepseek-v4.1-flash`

## Setup

```bash
npm install
cp .env.example .env
```

Open `.env` and set your key:

```env
OPENROUTER_API_KEY=your_actual_key
OPENROUTER_MODEL=deepseek/deepseek-v4.1-flash
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

Get an API key from [OpenRouter](https://openrouter.ai/keys). Never commit `.env` or share your API key.

## Run Module 4.1

```bash
npm run typecheck
npm run tutorial:4-1
```

This module now calls the actual OpenRouter model for all three examples:

1. **Tool calling:** DeepSeek receives a bound calculator tool, decides whether to call it, and LangGraph routes to the prebuilt `ToolNode`.
2. **Support routing:** DeepSeek classifies the customer request into a category. The `pathMap` maps that category to a specialist node, which generates a response.
3. **Review/revise loop:** DeepSeek generates an answer, reviews it using structured output, and revises it until approved or the maximum revision count is reached.

Each LLM call uses the shared `createChatModel()` factory in `src/llm.ts`.

## Project layout

```text
langgraph-learning-project/
├── src/
│   ├── config.ts
│   ├── llm.ts
│   ├── state.ts
│   └── utils/logger.ts
├── tutorials/
│   └── tutorial-4-1/
│       ├── graph.ts
│       ├── main.ts
│       ├── state.ts
│       ├── tools.ts
│       ├── toolNode.ts
│       ├── routing.ts
│       └── README.md
├── .env.example
├── package.json
└── tsconfig.json
```

## Notes about OpenRouter and model capabilities

- OpenRouter provides an OpenAI-compatible API, so the project uses LangChain's `ChatOpenAI` integration with `baseURL` set to `https://openrouter.ai/api/v1`.
- The requested model ID is `deepseek/deepseek-v4.1-flash`.
- Tool calling and structured output depend on the selected model/provider route supporting those capabilities. If the provider reports that a capability is unsupported, check the model's OpenRouter model page and select a compatible provider route.
- API usage may incur charges according to OpenRouter's model/provider pricing.
- `OPENROUTER_API_KEY` is read at runtime. If it is missing, the model factory throws a helpful setup error.

## Experiment with the concepts

- Change the human prompt in `tutorials/tutorial-4-1/main.ts`.
- Add a tool to `tutorials/tutorial-4-1/tools.ts`, then bind it in the model node and include it in the `ToolNode`.
- Add a category to the support schema, state type, routing function, graph node, and path map.
- Change `maxRevisions` in `src/config.ts` to explore loop limits.

## Future tutorials

Create a new folder such as `tutorials/tutorial-4-2/`. Reuse `src/llm.ts`, `src/config.ts`, and shared state types rather than creating another provider client in each lesson.
