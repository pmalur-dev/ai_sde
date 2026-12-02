import { Module } from '@/types/curriculum';

export const module08: Module = {
  id: 'mod-08',
  number: '08',
  title: 'Generative AI and AI Application Engineering',
  shortTitle: 'GenAI & Agents',
  description:
    'Building production AI systems: LLM fundamentals, prompt engineering, Hugging Face, local model execution with Ollama, Retrieval-Augmented Generation (RAG), AI agents, MCP, evaluation, and AI security.',
  chapters: [
    {
      id: 'm8-c1-llm-fundamentals',
      title: 'LLM Fundamentals & Prompt Engineering',
      description: 'How LLMs work, tokenization, embeddings, APIs, structured outputs, and tool/function calling.',
      topics: [
        {
          id: 'm8-llm-core',
          title: 'Language Models, Tokens, Embeddings & Context Windows',
          description: 'Autoregressive generation, BPE tokenization, dense vector embeddings, and context limits.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: [],
          learningObjectives: [
            'Understand BPE tokenization, token pricing, and context window trade-offs',
            'Use dense embeddings for semantic similarity and clustering',
          ],
          subtopics: [
            { id: 'm8-llm-core-1', title: 'Language model fundamentals (pretraining, SFT, RLHF)' },
            { id: 'm8-llm-core-2', title: 'Tokens and tokenization (BPE, tiktoken)' },
            { id: 'm8-llm-core-3', title: 'Embeddings and semantic vector spaces' },
            { id: 'm8-llm-core-4', title: 'Transformer architecture in LLMs & context windows' },
          ],
          resources: [
            { title: 'Anthropic Prompt Engineering Overview', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview', type: 'Docs' },
          ],
        },
        {
          id: 'm8-llm-apis',
          title: 'Prompt Engineering, LLM APIs, Structured Outputs & Model Selection',
          description: 'System prompts, few-shot prompting, JSON schema outputs, function calling, and model routing.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['Language Models, Tokens, Embeddings & Context Windows'],
          learningObjectives: [
            'Write reliable prompts using system instructions, few-shot, and CoT',
            'Enforce strict JSON schemas with structured outputs and function calling',
            'Select models by latency, reasoning capability, and cost',
          ],
          subtopics: [
            { id: 'm8-llm-apis-1', title: 'Prompt engineering (zero-shot, few-shot, CoT)' },
            { id: 'm8-llm-apis-2', title: 'LLM APIs (streaming, temperature, top-p)' },
            { id: 'm8-llm-apis-3', title: 'Structured outputs (JSON Schema / Pydantic / Zod)' },
            { id: 'm8-llm-apis-4', title: 'Function calling basics and model selection' },
          ],
          resources: [
            { title: 'Google Gemini API Docs', url: 'https://ai.google.dev/gemini-api/docs', type: 'Docs' },
            { title: 'OpenAI Platform Docs', url: 'https://platform.openai.com/docs/overview', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm8-c5-hf-local',
      title: 'Hugging Face & Local Model Execution',
      description: 'Practical usage of pretrained open-weight models via Hugging Face Transformers and local execution with Ollama.',
      topics: [
        {
          id: 'm8-huggingface',
          title: 'Hugging Face',
          description: 'Navigating the Hugging Face ecosystem, loading pretrained models and tokenizers, and running inference in Python.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['Language Models, Tokens, Embeddings & Context Windows'],
          learningObjectives: [
            'Navigate the Hugging Face Hub to find and evaluate pretrained models',
            'Load tokenizers and models using the Transformers library for inference in Python',
          ],
          subtopics: [
            { id: 'm8-huggingface-1', title: 'Hugging Face ecosystem fundamentals' },
            { id: 'm8-huggingface-2', title: 'Transformers library' },
            { id: 'm8-huggingface-3', title: 'Loading pretrained models' },
            { id: 'm8-huggingface-4', title: 'Tokenizers and model inference' },
            { id: 'm8-huggingface-5', title: 'Using pretrained models in Python applications' },
          ],
          resources: [
            { title: 'Hugging Face Transformers Quicktour', url: 'https://huggingface.co/docs/transformers/quicktour', type: 'Docs' },
          ],
        },
        {
          id: 'm8-local-models',
          title: 'Local Model Execution',
          description: 'Running open-weight models locally with Ollama, integrating local endpoints, comparing hosted vs local APIs, and basic quantization.',
          difficulty: 'Easy',
          priority: 'AI Specialization',
          prerequisites: ['Language Models, Tokens, Embeddings & Context Windows'],
          learningObjectives: [
            'Install and run open-weight LLMs locally with Ollama and call them from applications',
            'Compare hosted APIs vs local execution and understand basic quantization trade-offs',
          ],
          subtopics: [
            { id: 'm8-local-models-1', title: 'Ollama fundamentals' },
            { id: 'm8-local-models-2', title: 'Installing and running local models' },
            { id: 'm8-local-models-3', title: 'Integrating local models into applications' },
            { id: 'm8-local-models-4', title: 'Hosted API vs local model comparison' },
            { id: 'm8-local-models-5', title: 'Basic model quantization concepts' },
          ],
          resources: [
            { title: 'Ollama Documentation', url: 'https://github.com/ollama/ollama', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm8-c2-rag',
      title: 'Retrieval-Augmented Generation (RAG)',
      description: 'End-to-end document pipelines, vector databases, hybrid search, reranking, and RAG evaluation.',
      topics: [
        {
          id: 'm8-rag-ingestion',
          title: 'Document Ingestion, Chunking & Vector Databases',
          description: 'Parsing PDFs/HTML/Markdown, chunking strategies, embedding generation, and vector indexes.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Prompt Engineering, LLM APIs, Structured Outputs & Model Selection'],
          learningObjectives: [
            'Design chunking pipelines preserving semantic boundaries and metadata',
            'Store and query embeddings in vector databases (pgvector, Pinecone, Qdrant)',
          ],
          subtopics: [
            { id: 'm8-rag-ingestion-1', title: 'Document ingestion and parsing (PDF, HTML, Markdown)' },
            { id: 'm8-rag-ingestion-2', title: 'Chunking strategies (fixed, recursive, semantic)' },
            { id: 'm8-rag-ingestion-3', title: 'Embedding generation and batching' },
            { id: 'm8-rag-ingestion-4', title: 'Vector databases and HNSW/IVF indexing' },
          ],
          resources: [
            { title: 'Pinecone Vector Database Learning Center', url: 'https://www.pinecone.io/learn/', type: 'Guide' },
          ],
        },
        {
          id: 'm8-rag-retrieval',
          title: 'Similarity Search, Hybrid Search, Reranking & RAG Evaluation',
          description: 'Cosine/dot-product search, BM25 + dense hybrid retrieval, cross-encoder reranking, and RAGAS.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Document Ingestion, Chunking & Vector Databases'],
          learningObjectives: [
            'Combine keyword BM25 and dense vector search with Reciprocal Rank Fusion',
            'Improve precision using cross-encoder rerankers and measure faithfulness/recall',
          ],
          subtopics: [
            { id: 'm8-rag-retrieval-1', title: 'Similarity search and metadata filtering' },
            { id: 'm8-rag-retrieval-2', title: 'Retrieval strategies (HyDE, multi-query)' },
            { id: 'm8-rag-retrieval-3', title: 'Hybrid search (BM25 + dense vectors)' },
            { id: 'm8-rag-retrieval-4', title: 'Reranking (Cross-Encoders, Cohere Rerank)' },
            { id: 'm8-rag-retrieval-5', title: 'RAG evaluation (faithfulness, context recall, RAGAS)' },
          ],
          resources: [
            { title: 'RAGAS Evaluation Docs', url: 'https://docs.ragas.io/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm8-c3-agents',
      title: 'AI Agents & Agentic Workflows',
      description: 'Tool-using agents, memory, planning, multi-agent systems, LangGraph, and MCP.',
      topics: [
        {
          id: 'm8-agents-arch',
          title: 'Tool Calling, Agent Architecture, Memory & Planning',
          description: 'ReAct loops, tool schemas, short/long-term agent memory, and task decomposition.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Similarity Search, Hybrid Search, Reranking & RAG Evaluation'],
          learningObjectives: [
            'Build tool-calling ReAct loops with bounded retries and state',
            'Design short-term conversation state and persistent episodic/semantic memory',
          ],
          subtopics: [
            { id: 'm8-agents-arch-1', title: 'Tool calling and function calling loops' },
            { id: 'm8-agents-arch-2', title: 'Agent architecture (ReAct, Reflexion)' },
            { id: 'm8-agents-arch-3', title: 'Agent memory (short-term, episodic, semantic)' },
            { id: 'm8-agents-arch-4', title: 'Planning and execution (task decomposition)' },
          ],
          resources: [
            { title: 'Anthropic Building Effective Agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', type: 'Guide' },
          ],
        },
        {
          id: 'm8-agents-frameworks',
          title: 'Multi-Agent Systems, LangChain, LangGraph & MCP Fundamentals',
          description: 'Orchestrating stateful agent graphs, multi-agent handoffs, and Model Context Protocol (MCP).',
          difficulty: 'Very Hard',
          priority: 'AI Specialization',
          prerequisites: ['Tool Calling, Agent Architecture, Memory & Memory & Planning'.replace('Memory & ', '')],
          learningObjectives: [
            'Model cyclic, stateful agent workflows with LangGraph',
            'Connect tools and context sources cleanly via Model Context Protocol (MCP)',
          ],
          subtopics: [
            { id: 'm8-agents-frameworks-1', title: 'Multi-agent systems and supervisor/handoff patterns' },
            { id: 'm8-agents-frameworks-2', title: 'LangChain abstractions and runnable chains' },
            { id: 'm8-agents-frameworks-3', title: 'LangGraph stateful graphs and human-in-the-loop' },
            { id: 'm8-agents-frameworks-4', title: 'MCP (Model Context Protocol) fundamentals' },
          ],
          resources: [
            { title: 'LangGraph Documentation', url: 'https://langchain-ai.github.io/langgraph/', type: 'Docs' },
            { title: 'Model Context Protocol Docs', url: 'https://modelcontextprotocol.io/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm8-c4-production-ai',
      title: 'Production AI Engineering',
      description: 'LLM evaluation, guardrails, prompt injection defense, latency/cost optimization, and reliability.',
      topics: [
        {
          id: 'm8-prod-eval-safety',
          title: 'LLM Evaluation, Hallucination Handling, Guardrails & Security',
          description: 'Golden datasets, LLM-as-a-judge, grounding checks, guardrails, and prompt injection defense.',
          difficulty: 'Hard',
          priority: 'AI Specialization',
          prerequisites: ['Tool Calling, Agent Architecture, Memory & Planning'],
          learningObjectives: [
            'Build automated eval suites with deterministic assertions and LLM-as-a-judge',
            'Defend against prompt injection, jailbreaks, and PII leakage',
          ],
          subtopics: [
            { id: 'm8-prod-eval-safety-1', title: 'LLM evaluation (golden datasets, LLM-as-a-judge)' },
            { id: 'm8-prod-eval-safety-2', title: 'Hallucination handling and citation grounding' },
            { id: 'm8-prod-eval-safety-3', title: 'Input/output guardrails' },
            { id: 'm8-prod-eval-safety-4', title: 'Prompt injection security and OWASP LLM Top 10' },
            { id: 'm8-prod-eval-safety-5', title: 'AI application security and PII redaction' },
          ],
          resources: [
            { title: 'OWASP Top 10 for LLM Applications', url: 'https://genai.owasp.org/llm-top-10/', type: 'Guide' },
          ],
        },
        {
          id: 'm8-prod-ops',
          title: 'Monitoring, Latency/Cost Optimization, Deployment & Reliability',
          description: 'Token/trace observability, semantic caching, prompt caching, fallback routing, and CI evals.',
          difficulty: 'Very Hard',
          priority: 'AI Specialization',
          prerequisites: ['LLM Evaluation, Hallucination Handling, Guardrails & Security'],
          learningObjectives: [
            'Trace LLM calls, token usage, and TTFT/latency in production',
            'Reduce cost and latency via prompt caching, semantic caching, and model routing',
            'Ship reliable AI features with fallbacks, timeouts, and regression testing',
          ],
          subtopics: [
            { id: 'm8-prod-ops-1', title: 'AI monitoring and trace observability' },
            { id: 'm8-prod-ops-2', title: 'Latency optimization (streaming, TTFT, speculative/parallel)' },
            { id: 'm8-prod-ops-3', title: 'Cost optimization (prompt caching, model routing, batching)' },
            { id: 'm8-prod-ops-4', title: 'AI deployment, testing, and reliability (fallbacks, retries)' },
          ],
          resources: [
            { title: 'Langfuse Open Source LLM Engineering', url: 'https://langfuse.com/docs', type: 'Docs' },
          ],
        },
      ],
    },
  ],
};
