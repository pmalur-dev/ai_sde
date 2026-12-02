import { Module } from '@/types/curriculum';

export const module05: Module = {
  id: 'mod-05',
  number: '05',
  title: 'Backend and Database Development',
  shortTitle: 'Backend & DB',
  description:
    'Building production APIs with Node.js and Express (primary), PostgreSQL, MongoDB, ORMs, Redis caching, testing/deployment, plus Python and FastAPI as a secondary backend for AI services.',
  chapters: [
    {
      id: 'm5-c1-node-api',
      title: 'Node.js, Express & REST API Architecture',
      description: 'Server-side JavaScript runtime, HTTP semantics, Express middleware, and MVC.',
      topics: [
        {
          id: 'm5-node-express',
          title: 'Node.js Fundamentals, Express.js & HTTP',
          description: 'Node event loop, streams, Express server setup, and HTTP request/response lifecycle.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Build HTTP servers with Node.js and Express.js',
            'Use HTTP methods, status codes, headers, and query/body parsers',
          ],
          subtopics: [
            { id: 'm5-node-express-1', title: 'Node.js fundamentals and runtime architecture' },
            { id: 'm5-node-express-2', title: 'HTTP fundamentals (methods, status codes, headers)' },
            { id: 'm5-node-express-3', title: 'Express.js setup and request lifecycle' },
          ],
          resources: [
            { title: 'Node.js Official Docs', url: 'https://nodejs.org/en/learn', type: 'Docs' },
            { title: 'Express.js Guide', url: 'https://expressjs.com/en/guide/routing.html', type: 'Docs' },
          ],
        },
        {
          id: 'm5-rest-mvc',
          title: 'REST API Design, Middleware, Routing & MVC',
          description: 'Resource-oriented API design, custom middleware chains, controllers, and MVC layering.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Node.js Fundamentals, Express.js & HTTP'],
          learningObjectives: [
            'Design consistent RESTful endpoints, pagination, and versioning',
            'Separate routes, controllers, services, and error-handling middleware',
          ],
          subtopics: [
            { id: 'm5-rest-mvc-1', title: 'REST API design principles and versioning' },
            { id: 'm5-rest-mvc-2', title: 'Middleware architecture' },
            { id: 'm5-rest-mvc-3', title: 'Routing and controllers' },
            { id: 'm5-rest-mvc-4', title: 'MVC and layered service architecture' },
          ],
          resources: [
            { title: 'Microsoft REST API Guidelines', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design', type: 'Guide' },
          ],
        },
        {
          id: 'm5-node-production',
          title: 'Backend Testing, Deployment & Architecture (Node.js)',
          description: 'Automated Node.js/Express testing, Docker containerization, production deployment, and scalable backend architecture.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: [
            'REST API Design, Middleware, Routing & MVC',
            'PostgreSQL, Relationships, Indexing & Optimization',
          ],
          learningObjectives: [
            'Write reliable unit, integration, and API tests for Express routes and services',
            'Containerize and deploy Node.js backends with health checks and graceful shutdown',
            'Apply clean backend architecture and system design patterns for production services',
          ],
          subtopics: [
            { id: 'm5-node-production-1', title: 'Backend testing (unit, integration & API tests)' },
            { id: 'm5-node-production-2', title: 'Mocking services and test database isolation' },
            { id: 'm5-node-production-3', title: 'Dockerizing Node.js + Express services & production deployment' },
            { id: 'm5-node-production-4', title: 'Health checks, graceful shutdown, and environment config' },
            { id: 'm5-node-production-5', title: 'Backend architecture and system design patterns' },
          ],
          resources: [
            { title: 'Node.js Test Runner Guide', url: 'https://nodejs.org/en/learn/test-runner/introduction', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm5-c2-auth-security',
      title: 'Authentication, Security & Real-Time Features',
      description: 'Securing APIs, token flows, validation, rate limiting, file uploads, and WebSockets.',
      topics: [
        {
          id: 'm5-auth-tokens',
          title: 'Authentication, Password Hashing, JWT & Sessions',
          description: 'bcrypt/argon2 hashing, stateless JWTs, refresh token rotation, and stateful sessions.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['REST API Design, Middleware, Routing & MVC'],
          learningObjectives: [
            'Hash and verify passwords securely with bcrypt or argon2',
            'Implement access/refresh token flows and HttpOnly cookies',
          ],
          subtopics: [
            { id: 'm5-auth-tokens-1', title: 'Authentication and authorization (RBAC)' },
            { id: 'm5-auth-tokens-2', title: 'Password hashing (bcrypt, argon2, salting)' },
            { id: 'm5-auth-tokens-3', title: 'JWT, access tokens, and refresh tokens' },
            { id: 'm5-auth-tokens-4', title: 'Cookies and server-side sessions' },
          ],
          resources: [
            { title: 'OWASP Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', type: 'Guide' },
          ],
        },
        {
          id: 'm5-api-hardening',
          title: 'CORS, Input Validation, Error Handling & Rate Limiting',
          description: 'Schema validation, centralized error handling, CORS policies, and abuse protection.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['REST API Design, Middleware, Routing & MVC'],
          learningObjectives: [
            'Validate request payloads with Zod/Joi before business logic',
            'Configure CORS origins and token-bucket/sliding-window rate limiting',
          ],
          subtopics: [
            { id: 'm5-api-hardening-1', title: 'CORS configuration and preflight requests' },
            { id: 'm5-api-hardening-2', title: 'Input validation and sanitization' },
            { id: 'm5-api-hardening-3', title: 'Centralized error handling' },
            { id: 'm5-api-hardening-4', title: 'Rate limiting and throttling' },
          ],
          resources: [
            { title: 'MDN CORS Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS', type: 'Docs' },
          ],
        },
        {
          id: 'm5-realtime-media',
          title: 'File Uploads, Email/OTP & WebSockets',
          description: 'Multipart uploads to object storage, transactional email/OTP verification, and bidirectional sockets.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Authentication, Password Hashing, JWT & Sessions'],
          learningObjectives: [
            'Handle multipart file uploads and presigned S3 URLs',
            'Implement OTP verification flows and real-time WebSocket channels',
          ],
          subtopics: [
            { id: 'm5-realtime-media-1', title: 'File uploads and object storage (S3/presigned URLs)' },
            { id: 'm5-realtime-media-2', title: 'Transactional email and OTP verification' },
            { id: 'm5-realtime-media-3', title: 'WebSockets and real-time messaging' },
          ],
          resources: [
            { title: 'MDN WebSockets API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm5-c3-databases-caching',
      title: 'Databases, ORMs, Redis & Queues',
      description: 'Relational PostgreSQL, NoSQL MongoDB, ORMs, Redis caching, and background workers.',
      topics: [
        {
          id: 'm5-postgres',
          title: 'PostgreSQL, Relationships, Indexing & Optimization',
          description: 'Production PostgreSQL schema design, foreign keys, indexes, transactions, and query tuning.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['REST API Design, Middleware, Routing & MVC'],
          learningObjectives: [
            'Model 1:1, 1:N, and M:N relationships in PostgreSQL',
            'Optimize slow queries using indexes and transaction blocks',
          ],
          subtopics: [
            { id: 'm5-postgres-1', title: 'PostgreSQL setup and SQL relationships/joins' },
            { id: 'm5-postgres-2', title: 'Database indexing and query optimization' },
            { id: 'm5-postgres-3', title: 'Transactions and connection pooling' },
          ],
          resources: [
            { title: 'PostgreSQL Official Docs', url: 'https://www.postgresql.org/docs/', type: 'Docs' },
          ],
        },
        {
          id: 'm5-mongodb-orm',
          title: 'MongoDB & Prisma / Drizzle ORM',
          description: 'Document modeling in MongoDB and type-safe database access with Prisma or Drizzle.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['PostgreSQL, Relationships, Indexing & Optimization'],
          learningObjectives: [
            'Perform MongoDB CRUD, embedding vs referencing, and aggregations',
            'Manage migrations and type-safe queries using Prisma or Drizzle ORM',
          ],
          subtopics: [
            { id: 'm5-mongodb-orm-1', title: 'MongoDB CRUD and aggregation pipelines' },
            { id: 'm5-mongodb-orm-2', title: 'MongoDB relationships (embed vs reference)' },
            { id: 'm5-mongodb-orm-3', title: 'Prisma or Drizzle ORM schemas and migrations' },
          ],
          resources: [
            { title: 'Prisma Documentation', url: 'https://www.prisma.io/docs', type: 'Docs' },
            { title: 'Drizzle ORM Docs', url: 'https://orm.drizzle.team/docs/overview', type: 'Docs' },
          ],
        },
        {
          id: 'm5-redis-queues',
          title: 'Redis, Caching Strategies, Background Jobs & Queues',
          description: 'In-memory data structures, cache invalidation patterns, and asynchronous job workers.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['PostgreSQL, Relationships, Indexing & Optimization'],
          learningObjectives: [
            'Implement Cache-Aside, Write-Through, and TTL invalidation with Redis',
            'Offload heavy tasks to BullMQ/Redis background job queues',
          ],
          subtopics: [
            { id: 'm5-redis-queues-1', title: 'Redis data structures and pub/sub' },
            { id: 'm5-redis-queues-2', title: 'Caching strategies and invalidation' },
            { id: 'm5-redis-queues-3', title: 'Background jobs and message queues (BullMQ)' },
          ],
          resources: [
            { title: 'Redis Documentation', url: 'https://redis.io/docs/latest/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm5-c4-python-fastapi',
      title: 'Secondary Backend: Python & FastAPI',
      description: 'Intermediate Python backend foundations and practical FastAPI services for AI and LLM applications.',
      topics: [
        {
          id: 'm5-fastapi-core',
          title: 'Python Backend Foundations & FastAPI Core',
          description: 'Intermediate Python patterns, FastAPI project layout, REST endpoints, Pydantic models, and async execution.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['REST API Design, Middleware, Routing & MVC'],
          learningObjectives: [
            'Apply intermediate Python typing, modules, and virtual environments for backend services',
            'Build typed REST endpoints with FastAPI, Pydantic validation, and async/await',
          ],
          subtopics: [
            { id: 'm5-fastapi-core-1', title: 'Python fundamentals required for backend development' },
            { id: 'm5-fastapi-core-2', title: 'FastAPI fundamentals and project structure' },
            { id: 'm5-fastapi-core-3', title: 'REST API development using FastAPI' },
            { id: 'm5-fastapi-core-4', title: 'Pydantic validation and serialization' },
            { id: 'm5-fastapi-core-5', title: 'Async/await fundamentals' },
          ],
          resources: [
            { title: 'FastAPI Official Tutorial', url: 'https://fastapi.tiangolo.com/tutorial/', type: 'Docs' },
            { title: 'Pydantic Documentation', url: 'https://docs.pydantic.dev/latest/', type: 'Docs' },
          ],
        },
        {
          id: 'm5-fastapi-ai-db',
          title: 'FastAPI Dependencies, Auth, Databases & AI Integration',
          description: 'Practical FastAPI dependency injection, middleware/auth basics, database/API integration, and serving LLMs/ML models.',
          difficulty: 'Moderate',
          priority: 'AI Specialization',
          prerequisites: ['Python Backend Foundations & FastAPI Core'],
          learningObjectives: [
            'Use FastAPI dependency injection, middleware, and basic token authentication',
            'Connect FastAPI services to databases, external APIs, and LLM/ML inference workflows',
          ],
          subtopics: [
            { id: 'm5-fastapi-ai-db-1', title: 'Dependency injection' },
            { id: 'm5-fastapi-ai-db-2', title: 'Middleware and authentication basics' },
            { id: 'm5-fastapi-ai-db-3', title: 'Connecting FastAPI to databases and external APIs' },
            { id: 'm5-fastapi-ai-db-4', title: 'Integrating LLMs and ML models through FastAPI' },
          ],
          resources: [
            { title: 'FastAPI Dependencies & Security', url: 'https://fastapi.tiangolo.com/tutorial/dependencies/', type: 'Docs' },
          ],
        },
      ],
    },
  ],
};
