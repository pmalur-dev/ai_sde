import { Module } from '@/types/curriculum';

export const module06: Module = {
  id: 'mod-06',
  number: '06',
  title: 'Software Engineering and System Design',
  shortTitle: 'Sys Design & DevOps',
  description:
    'Production engineering practices: Git workflows, Linux, testing, observability, OWASP security, Docker, CI/CD, AWS, LLD, HLD, and distributed systems.',
  chapters: [
    {
      id: 'm6-c1-eng-practices',
      title: 'Engineering Practices, Linux & Testing',
      description: 'Team Git workflows, Linux shell proficiency, automated testing, and observability.',
      topics: [
        {
          id: 'm6-git-linux',
          title: 'Git Workflows, GitHub, Linux & Command Line',
          description: 'Rebasing, cherry-picking, GitHub Actions basics, Linux filesystem, permissions, and shell scripting.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Use feature-branch, rebase, and squash workflows cleanly',
            'Navigate Linux processes, permissions, pipes, and SSH confidently',
          ],
          subtopics: [
            { id: 'm6-git-linux-1', title: 'Git workflows (rebase, cherry-pick, bisect)' },
            { id: 'm6-git-linux-2', title: 'GitHub collaboration, PR reviews, and branch protection' },
            { id: 'm6-git-linux-3', title: 'Linux fundamentals and permissions' },
            { id: 'm6-git-linux-4', title: 'Command line tools (grep, awk, curl, ssh)' },
          ],
          resources: [
            { title: 'Missing Semester of Your CS Education', url: 'https://missing.csail.mit.edu/', type: 'Course' },
          ],
        },
        {
          id: 'm6-testing',
          title: 'Unit, Integration, API & End-to-End Testing (Playwright)',
          description: 'Testing pyramid, mocking, contract/API testing, and browser automation with Playwright.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Git Workflows, GitHub, Linux & Command Line'],
          learningObjectives: [
            'Write fast, isolated unit tests and realistic integration tests',
            'Automate end-to-end user flows with Playwright',
          ],
          subtopics: [
            { id: 'm6-testing-1', title: 'Unit testing and mocking' },
            { id: 'm6-testing-2', title: 'Integration testing' },
            { id: 'm6-testing-3', title: 'API testing (Supertest / Postman)' },
            { id: 'm6-testing-4', title: 'End-to-end testing with Playwright' },
          ],
          resources: [
            { title: 'Playwright Documentation', url: 'https://playwright.dev/docs/intro', type: 'Docs' },
          ],
        },
        {
          id: 'm6-observability-security',
          title: 'Debugging, Logging, Monitoring & OWASP Security',
          description: 'Structured logging, metrics/traces, root-cause debugging, and OWASP Top 10 mitigations.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Unit, Integration, API & End-to-End Testing (Playwright)'],
          learningObjectives: [
            'Instrument structured logs, metrics, and distributed traces',
            'Identify and mitigate OWASP Top 10 vulnerabilities',
          ],
          subtopics: [
            { id: 'm6-observability-security-1', title: 'Debugging and profiling techniques' },
            { id: 'm6-observability-security-2', title: 'Structured logging and alerting' },
            { id: 'm6-observability-security-3', title: 'Monitoring and observability (Prometheus, Grafana, OpenTelemetry)' },
            { id: 'm6-observability-security-4', title: 'Application security and OWASP Top 10' },
          ],
          resources: [
            { title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm6-c2-containers-cloud',
      title: 'Docker, CI/CD & Cloud Infrastructure',
      description: 'Containerization, automated pipelines, AWS cloud services, and orchestration.',
      topics: [
        {
          id: 'm6-docker',
          title: 'Docker & Advanced Docker',
          description: 'Container images, Dockerfiles, multi-stage builds, Docker Compose, networking, and volumes.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Git Workflows, GitHub, Linux & Command Line'],
          learningObjectives: [
            'Write minimal, secure multi-stage Dockerfiles',
            'Orchestrate multi-service local stacks with Docker Compose',
          ],
          subtopics: [
            { id: 'm6-docker-1', title: 'Docker fundamentals (images, containers, Dockerfile)' },
            { id: 'm6-docker-2', title: 'Docker Compose, volumes, and bridge networks' },
            { id: 'm6-docker-3', title: 'Advanced Docker (multi-stage builds, layer caching, security)' },
          ],
          resources: [
            { title: 'Docker Official Docs', url: 'https://docs.docker.com/get-started/', type: 'Docs' },
          ],
        },
        {
          id: 'm6-cicd-aws',
          title: 'CI/CD, AWS Fundamentals & Cloud Deployment',
          description: 'Automated build/test/deploy pipelines, core AWS services (EC2, S3, RDS, IAM), and cloud hosting.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Docker & Advanced Docker'],
          learningObjectives: [
            'Build GitHub Actions CI/CD workflows for lint, test, and deploy',
            'Deploy services using AWS IAM, EC2/ECS, S3, and RDS',
          ],
          subtopics: [
            { id: 'm6-cicd-aws-1', title: 'CI/CD pipelines (GitHub Actions)' },
            { id: 'm6-cicd-aws-2', title: 'AWS fundamentals (IAM, EC2, S3, RDS, VPC)' },
            { id: 'm6-cicd-aws-3', title: 'Cloud deployment strategies (blue-green, canary)' },
          ],
          resources: [
            { title: 'GitHub Actions Docs', url: 'https://docs.github.com/en/actions', type: 'Docs' },
            { title: 'AWS Getting Started', url: 'https://aws.amazon.com/getting-started/', type: 'Docs' },
          ],
        },
        {
          id: 'm6-kubernetes',
          title: 'Kubernetes',
          description: 'Container orchestration: Pods, Deployments, Services, Ingress, ConfigMaps, and scaling.',
          difficulty: 'Very Hard',
          priority: 'Advanced / Optional',
          prerequisites: ['CI/CD, AWS Fundamentals & Cloud Deployment'],
          learningObjectives: [
            'Understand Kubernetes control plane, pods, deployments, and services',
            'Configure rolling updates, readiness probes, and horizontal autoscaling',
          ],
          subtopics: [
            { id: 'm6-kubernetes-1', title: 'Kubernetes architecture (Pods, Nodes, Control Plane)' },
            { id: 'm6-kubernetes-2', title: 'Deployments, Services, and Ingress' },
            { id: 'm6-kubernetes-3', title: 'ConfigMaps, Secrets, and autoscaling (HPA)' },
          ],
          resources: [
            { title: 'Kubernetes Official Tutorials', url: 'https://kubernetes.io/docs/tutorials/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm6-c3-system-design',
      title: 'Low-Level, High-Level & Distributed System Design',
      description: 'Object-oriented machine coding, scalable architectures, and distributed data systems.',
      topics: [
        {
          id: 'm6-lld',
          title: 'Low-Level Design (LLD)',
          description: 'Machine coding, class diagrams, concurrency-safe components, and extensible interfaces.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Docker & Advanced Docker'],
          learningObjectives: [
            'Design clean object-oriented systems (Parking Lot, Rate Limiter, Splitwise)',
            'Apply SOLID principles and design patterns in timed machine coding',
          ],
          subtopics: [
            { id: 'm6-lld-1', title: 'Requirement gathering and class modeling' },
            { id: 'm6-lld-2', title: 'Classic LLD problems (Rate Limiter, Parking Lot, Elevator)' },
            { id: 'm6-lld-3', title: 'Concurrency and thread-safe LLD' },
          ],
          resources: [
            { title: 'Awesome Low Level Design', url: 'https://github.com/ashishps1/awesome-low-level-design', type: 'Guide' },
          ],
        },
        {
          id: 'm6-hld-core',
          title: 'High-Level Design: Caching, Load Balancing & Scalability',
          description: 'Horizontal vs vertical scaling, CDNs, reverse proxies, L4/L7 load balancing, and multi-tier caching.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['CI/CD, AWS Fundamentals & Cloud Deployment'],
          learningObjectives: [
            'Estimate QPS, storage, and bandwidth for system design interviews',
            'Design scalable architectures with load balancers, CDNs, and caches',
          ],
          subtopics: [
            { id: 'm6-hld-core-1', title: 'High-Level Design fundamentals & back-of-envelope estimation' },
            { id: 'm6-hld-core-2', title: 'Load balancing and consistent hashing' },
            { id: 'm6-hld-core-3', title: 'Caching layers (CDN, application, distributed cache)' },
            { id: 'm6-hld-core-4', title: 'Scalability patterns and stateless services' },
          ],
          resources: [
            { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'Guide' },
          ],
        },
        {
          id: 'm6-distributed',
          title: 'Microservices, Distributed Systems & Data Scaling',
          description: 'Service decomposition, event-driven queues, replication, sharding, and fault tolerance.',
          difficulty: 'Very Hard',
          priority: 'Core',
          prerequisites: ['High-Level Design: Caching, Load Balancing & Scalability'],
          learningObjectives: [
            'Evaluate monolith vs microservices trade-offs and saga patterns',
            'Design fault-tolerant systems using replication, sharding, and queues',
          ],
          subtopics: [
            { id: 'm6-distributed-1', title: 'Microservices communication (REST, gRPC, events)' },
            { id: 'm6-distributed-2', title: 'Distributed systems (CAP theorem, consensus, clock skew)' },
            { id: 'm6-distributed-3', title: 'Message queues and event streaming (Kafka, RabbitMQ)' },
            { id: 'm6-distributed-4', title: 'Database replication and sharding' },
            { id: 'm6-distributed-5', title: 'Fault tolerance (circuit breakers, retries, idempotency)' },
          ],
          resources: [
            { title: 'Designing Data-Intensive Applications (DDIA Notes)', url: 'https://dataintensive.net/', type: 'Guide' },
          ],
        },
        {
          id: 'm6-advanced-sysdesign',
          title: 'Advanced System Design',
          description: 'End-to-end case studies: URL shortener, notification engine, chat system, and AI inference gateway.',
          difficulty: 'Very Hard',
          priority: 'Advanced / Optional',
          prerequisites: ['Microservices, Distributed Systems & Data Scaling'],
          learningObjectives: [
            'Architect globally distributed, multi-region systems end-to-end',
            'Articulate latency, consistency, and cost trade-offs clearly',
          ],
          subtopics: [
            { id: 'm6-advanced-sysdesign-1', title: 'Design a real-time chat & notification system' },
            { id: 'm6-advanced-sysdesign-2', title: 'Design a distributed rate limiter & search autocomplete' },
            { id: 'm6-advanced-sysdesign-3', title: 'Design a scalable AI inference & streaming gateway' },
          ],
          resources: [
            { title: 'ByteByteGo System Design', url: 'https://bytebytego.com/', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
