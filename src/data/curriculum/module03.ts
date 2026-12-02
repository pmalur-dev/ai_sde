import { Module } from '@/types/curriculum';

export const module03: Module = {
  id: 'mod-03',
  number: '03',
  title: 'Core Computer Science',
  shortTitle: 'Core CS',
  description:
    'Essential computer science foundations: Database Management Systems, Operating Systems, Computer Networks, and Software Design Principles.',
  chapters: [
    {
      id: 'm3-c1-dbms',
      title: 'Database Management Systems (DBMS)',
      description: 'Relational theory, SQL querying, normalization, transactions, and indexing.',
      topics: [
        {
          id: 'm3-dbms-fundamentals',
          title: 'Database Fundamentals, ER Diagrams & Normalization',
          description: 'Relational model, keys, Entity-Relationship modeling, and 1NF-BCNF normal forms.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Design normalized relational schemas using ER diagrams',
            'Eliminate update anomalies using 1NF, 2NF, 3NF, and BCNF',
          ],
          subtopics: [
            { id: 'm3-dbms-fundamentals-1', title: 'Database fundamentals and relational databases' },
            { id: 'm3-dbms-fundamentals-2', title: 'Primary, foreign, candidate, and super keys' },
            { id: 'm3-dbms-fundamentals-3', title: 'ER diagrams and schema mapping' },
            { id: 'm3-dbms-fundamentals-4', title: 'Normalization (1NF, 2NF, 3NF, BCNF)' },
          ],
          resources: [
            { title: 'PostgreSQL Documentation', url: 'https://www.postgresql.org/docs/current/tutorial.html', type: 'Docs' },
          ],
        },
        {
          id: 'm3-dbms-sql',
          title: 'SQL, Joins, Subqueries & CTEs',
          description: 'Analytical and relational SQL queries with joins, aggregations, subqueries, and CTEs.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Database Fundamentals, ER Diagrams & Normalization'],
          learningObjectives: [
            'Write complex multi-table INNER, LEFT, RIGHT, and FULL joins',
            'Use correlated subqueries, window functions, and Common Table Expressions (CTEs)',
          ],
          subtopics: [
            { id: 'm3-dbms-sql-1', title: 'SQL DDL, DML, and aggregations (GROUP BY, HAVING)' },
            { id: 'm3-dbms-sql-2', title: 'Joins (INNER, LEFT, RIGHT, FULL, SELF)' },
            { id: 'm3-dbms-sql-3', title: 'Subqueries and correlated subqueries' },
            { id: 'm3-dbms-sql-4', title: 'CTEs and window functions' },
          ],
          resources: [
            { title: 'SQLBolt Interactive Tutorial', url: 'https://sqlbolt.com/', type: 'Practice' },
          ],
        },
        {
          id: 'm3-dbms-internals',
          title: 'Transactions, ACID, Indexing & Query Optimization',
          description: 'Concurrency control, isolation levels, B-Tree indexes, and EXPLAIN query plans.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['SQL, Joins, Subqueries & CTEs'],
          learningObjectives: [
            'Explain ACID properties and transaction isolation levels',
            'Design composite B-Tree indexes and read EXPLAIN ANALYZE output',
          ],
          subtopics: [
            { id: 'm3-dbms-internals-1', title: 'Transactions and ACID properties' },
            { id: 'm3-dbms-internals-2', title: 'Isolation levels and locking/MVCC' },
            { id: 'm3-dbms-internals-3', title: 'Indexing (B-Tree, Hash, composite indexes)' },
            { id: 'm3-dbms-internals-4', title: 'Query optimization and EXPLAIN plans' },
          ],
          resources: [
            { title: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm3-c2-os',
      title: 'Operating Systems',
      description: 'Process execution, concurrency, CPU scheduling, synchronization, and virtual memory.',
      topics: [
        {
          id: 'm3-os-processes',
          title: 'Processes, Threads & CPU Scheduling',
          description: 'Process states, PCB, context switching, user vs kernel threads, and scheduling algorithms.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Distinguish processes from threads and their shared/private memory',
            'Compare FCFS, SJF, Round Robin, and Priority scheduling',
          ],
          subtopics: [
            { id: 'm3-os-processes-1', title: 'Processes and Process Control Block (PCB)' },
            { id: 'm3-os-processes-2', title: 'Threads and multithreading models' },
            { id: 'm3-os-processes-3', title: 'CPU scheduling algorithms and context switching' },
          ],
          resources: [
            { title: 'OSTEP (Operating Systems: Three Easy Pieces)', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'Guide' },
          ],
        },
        {
          id: 'm3-os-sync',
          title: 'Synchronization & Deadlocks',
          description: 'Race conditions, mutexes, semaphores, classic concurrency problems, and deadlock handling.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Processes, Threads & CPU Scheduling'],
          learningObjectives: [
            'Prevent race conditions using mutexes, semaphores, and condition variables',
            'Identify the 4 Coffman conditions and deadlock prevention/avoidance',
          ],
          subtopics: [
            { id: 'm3-os-sync-1', title: 'Critical section, mutexes, and semaphores' },
            { id: 'm3-os-sync-2', title: 'Producer-Consumer and Readers-Writers problems' },
            { id: 'm3-os-sync-3', title: 'Deadlocks (Coffman conditions, prevention, Banker algorithm)' },
          ],
          resources: [
            { title: 'OSTEP Concurrency Chapters', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'Guide' },
          ],
        },
        {
          id: 'm3-os-memory',
          title: 'Memory Management & Virtual Memory',
          description: 'Paging, segmentation, TLB, page faults, and page replacement algorithms.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Processes, Threads & CPU Scheduling'],
          learningObjectives: [
            'Explain virtual-to-physical address translation with page tables and TLB',
            'Compare LRU, FIFO, and Optimal page replacement policies',
          ],
          subtopics: [
            { id: 'm3-os-memory-1', title: 'Memory management, paging, and segmentation' },
            { id: 'm3-os-memory-2', title: 'Virtual memory, page faults, and TLB' },
            { id: 'm3-os-memory-3', title: 'Page replacement algorithms and thrashing' },
          ],
          resources: [
            { title: 'OSTEP Virtualization Chapters', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm3-c3-networks',
      title: 'Computer Networks',
      description: 'Network models, transport protocols, DNS, HTTP/HTTPS, TLS, and network security.',
      topics: [
        {
          id: 'm3-net-models',
          title: 'OSI Model, TCP/IP, IP Addressing & DNS',
          description: 'Layered networking architecture, IPv4/IPv6, CIDR subnetting, and DNS resolution.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Map protocols to OSI and TCP/IP layers',
            'Explain IP addressing, NAT, and recursive DNS lookup',
          ],
          subtopics: [
            { id: 'm3-net-models-1', title: 'OSI model and TCP/IP stack' },
            { id: 'm3-net-models-2', title: 'IP addressing, subnets, and NAT' },
            { id: 'm3-net-models-3', title: 'DNS resolution and record types' },
          ],
          resources: [
            { title: 'Cloudflare Learning Center - Networking', url: 'https://www.cloudflare.com/learning/', type: 'Guide' },
          ],
        },
        {
          id: 'm3-net-protocols',
          title: 'TCP vs UDP, HTTP/HTTPS, TLS & Network Security',
          description: 'Reliable vs unreliable transport, HTTP lifecycle, TLS handshake, and common network threats.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['OSI Model, TCP/IP, IP Addressing & DNS'],
          learningObjectives: [
            'Contrast TCP 3-way handshake and congestion control with UDP',
            'Trace HTTPS requests through TLS handshake and certificates',
          ],
          subtopics: [
            { id: 'm3-net-protocols-1', title: 'TCP and UDP (handshakes, flow & congestion control)' },
            { id: 'm3-net-protocols-2', title: 'HTTP and HTTPS (methods, status codes, headers)' },
            { id: 'm3-net-protocols-3', title: 'TLS handshake, certificates, and encryption' },
            { id: 'm3-net-protocols-4', title: 'Network security (firewalls, MITM, DDoS basics)' },
          ],
          resources: [
            { title: 'MDN HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm3-c4-design',
      title: 'Software Design Principles',
      description: 'Clean architecture, SOLID principles, modularity, and Gang of Four design patterns.',
      topics: [
        {
          id: 'm3-design-solid',
          title: 'OOP, SOLID, Coupling & Cohesion',
          description: 'Writing maintainable, extensible object-oriented software with low coupling and high cohesion.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Apply all five SOLID principles to refactor rigid code',
            'Design modules with high cohesion and loose coupling',
          ],
          subtopics: [
            { id: 'm3-design-solid-1', title: 'OOP principles in real-world modeling' },
            { id: 'm3-design-solid-2', title: 'SOLID principles (SRP, OCP, LSP, ISP, DIP)' },
            { id: 'm3-design-solid-3', title: 'Coupling and cohesion' },
          ],
          resources: [
            { title: 'Refactoring.Guru Design Principles', url: 'https://refactoring.guru/design-patterns', type: 'Guide' },
          ],
        },
        {
          id: 'm3-design-patterns',
          title: 'Design Patterns',
          description: 'Creational, structural, and behavioral patterns used across production codebases.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['OOP, SOLID, Coupling & Cohesion'],
          learningObjectives: [
            'Implement Singleton, Factory, Builder, Strategy, Observer, and Adapter',
            'Recognize when to use composition over inheritance',
          ],
          subtopics: [
            { id: 'm3-design-patterns-1', title: 'Creational patterns (Factory, Builder, Singleton)' },
            { id: 'm3-design-patterns-2', title: 'Structural patterns (Adapter, Decorator, Proxy)' },
            { id: 'm3-design-patterns-3', title: 'Behavioral patterns (Strategy, Observer, Command)' },
          ],
          resources: [
            { title: 'Refactoring.Guru Catalog', url: 'https://refactoring.guru/design-patterns/catalog', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
