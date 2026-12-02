import { Module } from '@/types/curriculum';

export const module01: Module = {
  id: 'mod-01',
  number: '01',
  title: 'Programming Fundamentals',
  shortTitle: 'Fundamentals',
  description:
    'Core programming fluency in Java, JavaScript, and Python alongside foundational web markup, styling, and version control tooling.',
  chapters: [
    {
      id: 'm1-c1-java',
      title: 'Java Fundamentals & OOP',
      description: 'Strongly-typed programming, object-oriented design, and modern Java APIs.',
      topics: [
        {
          id: 'm1-java-basics',
          title: 'Variables, Data Types & Operators',
          description: 'Primitive types, type casting, arithmetic, logical, and bitwise operators in Java.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Declare and initialize primitive and reference variables',
            'Understand implicit vs explicit type casting',
            'Apply arithmetic, relational, logical, and ternary operators',
          ],
          subtopics: [
            { id: 'm1-java-basics-1', title: 'Variables and primitive data types' },
            { id: 'm1-java-basics-2', title: 'Type casting and wrapper classes' },
            { id: 'm1-java-basics-3', title: 'Arithmetic, relational, and logical operators' },
            { id: 'm1-java-basics-4', title: 'Bitwise operators and operator precedence' },
          ],
          resources: [
            { title: 'Oracle Java Tutorials - Language Basics', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/', type: 'Docs' },
          ],
        },
        {
          id: 'm1-java-control',
          title: 'Conditions, Loops & Methods',
          description: 'Control flow statements, iteration constructs, and modular method design.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Variables, Data Types & Operators'],
          learningObjectives: [
            'Write branching logic with if/else and switch expressions',
            'Use for, while, do-while, and enhanced for-each loops',
            'Define reusable methods with parameters, return types, and overloading',
          ],
          subtopics: [
            { id: 'm1-java-control-1', title: 'Conditional statements (if-else, switch)' },
            { id: 'm1-java-control-2', title: 'Loops (for, while, do-while, break, continue)' },
            { id: 'm1-java-control-3', title: 'Methods, parameters, and return values' },
            { id: 'm1-java-control-4', title: 'Method overloading and pass-by-value semantics' },
          ],
          resources: [
            { title: 'Java Control Flow Statements', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/flow.html', type: 'Docs' },
          ],
        },
        {
          id: 'm1-java-arrays-strings',
          title: 'Arrays, Strings & Recursion',
          description: 'Single/multi-dimensional arrays, immutable String handling, and recursive problem solving.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Conditions, Loops & Methods'],
          learningObjectives: [
            'Manipulate 1D and 2D arrays in Java',
            'Use String, StringBuilder, and common string methods efficiently',
            'Trace call stacks and write base/recursive cases',
          ],
          subtopics: [
            { id: 'm1-java-arrays-strings-1', title: '1D and 2D arrays' },
            { id: 'm1-java-arrays-strings-2', title: 'Strings and StringBuilder' },
            { id: 'm1-java-arrays-strings-3', title: 'Recursion fundamentals and call stack' },
          ],
          resources: [
            { title: 'Java Arrays Tutorial', url: 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html', type: 'Docs' },
          ],
        },
        {
          id: 'm1-java-oop',
          title: 'OOP Fundamentals in Java',
          description: 'Classes, objects, constructors, and the four pillars of object-oriented programming.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Arrays, Strings & Recursion'],
          learningObjectives: [
            'Model entities using classes, fields, and constructors',
            'Apply encapsulation, inheritance, polymorphism, and abstraction',
            'Use interfaces and abstract classes appropriately',
          ],
          subtopics: [
            { id: 'm1-java-oop-1', title: 'Classes, objects, and constructors' },
            { id: 'm1-java-oop-2', title: 'Encapsulation and access modifiers' },
            { id: 'm1-java-oop-3', title: 'Inheritance and method overriding' },
            { id: 'm1-java-oop-4', title: 'Polymorphism (compile-time and runtime)' },
            { id: 'm1-java-oop-5', title: 'Abstraction, abstract classes, and interfaces' },
          ],
          resources: [
            { title: 'Oracle OOP Concepts', url: 'https://docs.oracle.com/javase/tutorial/java/concepts/', type: 'Docs' },
          ],
        },
        {
          id: 'm1-java-advanced',
          title: 'Exceptions, Collections, Generics & Streams',
          description: 'Robust error handling, standard data structures, type-safe generics, and functional Java.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['OOP Fundamentals in Java'],
          learningObjectives: [
            'Handle checked and unchecked exceptions with try-catch-finally',
            'Use List, Set, Map, and Queue from the Collections Framework',
            'Write type-safe generic classes and functional Stream pipelines',
            'Understand basic thread creation and Runnable execution',
          ],
          subtopics: [
            { id: 'm1-java-advanced-1', title: 'Exception handling (try-catch, custom exceptions)' },
            { id: 'm1-java-advanced-2', title: 'Collections Framework (List, Set, Map)' },
            { id: 'm1-java-advanced-3', title: 'Generics and bounded type parameters' },
            { id: 'm1-java-advanced-4', title: 'Lambda expressions and functional interfaces' },
            { id: 'm1-java-advanced-5', title: 'Java Streams API (map, filter, reduce)' },
            { id: 'm1-java-advanced-6', title: 'Basic multithreading (Thread and Runnable)' },
          ],
          resources: [
            { title: 'Java Collections Framework', url: 'https://docs.oracle.com/javase/tutorial/collections/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm1-c2-js',
      title: 'JavaScript Fundamentals',
      description: 'Core JavaScript mechanics, browser DOM, and asynchronous programming.',
      topics: [
        {
          id: 'm1-js-basics',
          title: 'Variables, Functions, Scope & Closures',
          description: 'Execution context, lexical scoping, hoisting, and closures in JavaScript.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Differentiate var, let, const and primitive vs reference types',
            'Understand hoisting, lexical scope, and closure memory retention',
            'Write function declarations, expressions, and arrow functions',
          ],
          subtopics: [
            { id: 'm1-js-basics-1', title: 'Variables and data types (let, const, primitives)' },
            { id: 'm1-js-basics-2', title: 'Functions and arrow functions' },
            { id: 'm1-js-basics-3', title: 'Scope and hoisting' },
            { id: 'm1-js-basics-4', title: 'Closures and lexical environment' },
          ],
          resources: [
            { title: 'MDN JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'Docs' },
          ],
        },
        {
          id: 'm1-js-objects-dom',
          title: 'Objects, Prototypes, this & DOM',
          description: 'Prototype chain, this binding rules, DOM querying, and event handling.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Variables, Functions, Scope & Closures'],
          learningObjectives: [
            'Explain prototypal inheritance and this binding rules',
            'Query, create, and update DOM nodes cleanly',
            'Handle browser events and event delegation',
          ],
          subtopics: [
            { id: 'm1-js-objects-dom-1', title: 'Objects and prototypes' },
            { id: 'm1-js-objects-dom-2', title: 'The this keyword (call, apply, bind)' },
            { id: 'm1-js-objects-dom-3', title: 'DOM manipulation and traversal' },
            { id: 'm1-js-objects-dom-4', title: 'Events, bubbling, and delegation' },
          ],
          resources: [
            { title: 'JavaScript.info', url: 'https://javascript.info/', type: 'Guide' },
          ],
        },
        {
          id: 'm1-js-async',
          title: 'Event Loop, Promises, Async/Await & Fetch',
          description: 'Asynchronous JavaScript runtime model, error handling, ES6 modules, and HTTP requests.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Objects, Prototypes, this & DOM'],
          learningObjectives: [
            'Trace call stack, microtask queue, and macrotask queue in the event loop',
            'Chain Promises and write clean async/await with try/catch',
            'Organize code with ES6 modules and fetch data via Fetch API',
          ],
          subtopics: [
            { id: 'm1-js-async-1', title: 'Event loop, call stack, and task queues' },
            { id: 'm1-js-async-2', title: 'Promises and Promise combinators' },
            { id: 'm1-js-async-3', title: 'Async/await and error handling' },
            { id: 'm1-js-async-4', title: 'ES6 modules (import/export)' },
            { id: 'm1-js-async-5', title: 'Fetch API and JSON handling' },
          ],
          resources: [
            { title: 'MDN Using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm1-c3-python',
      title: 'Python Fundamentals',
      description: 'Pythonic syntax, built-in collections, OOP, file I/O, and environment management.',
      topics: [
        {
          id: 'm1-py-basics',
          title: 'Syntax, Data Types & Built-in Collections',
          description: 'Python syntax, dynamic typing, lists, tuples, sets, dictionaries, and comprehensions.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Write clean Python code following PEP 8 conventions',
            'Choose appropriately between lists, tuples, sets, and dicts',
            'Use slicing and list/dict comprehensions',
          ],
          subtopics: [
            { id: 'm1-py-basics-1', title: 'Syntax and variables' },
            { id: 'm1-py-basics-2', title: 'Data types and string formatting' },
            { id: 'm1-py-basics-3', title: 'Lists and tuples' },
            { id: 'm1-py-basics-4', title: 'Sets and dictionaries' },
          ],
          resources: [
            { title: 'Official Python Tutorial', url: 'https://docs.python.org/3/tutorial/', type: 'Docs' },
          ],
        },
        {
          id: 'm1-py-functions-oop',
          title: 'Functions, OOP & Modules',
          description: 'Functions, *args/**kwargs, classes, dunder methods, and modular Python packages.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Syntax, Data Types & Built-in Collections'],
          learningObjectives: [
            'Write Python functions with default, *args, and **kwargs parameters',
            'Define classes, inheritance, and magic methods',
            'Structure reusable modules and packages',
          ],
          subtopics: [
            { id: 'm1-py-functions-oop-1', title: 'Functions, *args, and **kwargs' },
            { id: 'm1-py-functions-oop-2', title: 'Python OOP and dunder methods' },
            { id: 'm1-py-functions-oop-3', title: 'Modules and packages' },
          ],
          resources: [
            { title: 'Python Classes Documentation', url: 'https://docs.python.org/3/tutorial/classes.html', type: 'Docs' },
          ],
        },
        {
          id: 'm1-py-tooling',
          title: 'Exceptions, File I/O & Virtual Environments',
          description: 'Error handling, context managers, virtual environments, and pip/uv package management.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Functions, OOP & Modules'],
          learningObjectives: [
            'Handle exceptions with try/except/else/finally',
            'Read and write files safely using with context managers',
            'Isolate project dependencies using venv and pip',
          ],
          subtopics: [
            { id: 'm1-py-tooling-1', title: 'Exception handling' },
            { id: 'm1-py-tooling-2', title: 'File handling and context managers' },
            { id: 'm1-py-tooling-3', title: 'Virtual environments (venv)' },
            { id: 'm1-py-tooling-4', title: 'Package management (pip, requirements.txt)' },
          ],
          resources: [
            { title: 'Python Packaging User Guide', url: 'https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm1-c4-web-tooling',
      title: 'Web Basics & Developer Tooling',
      description: 'HTML, CSS, responsive layouts, utility frameworks, Git, GitHub, and npm.',
      topics: [
        {
          id: 'm1-web-html-css',
          title: 'HTML, CSS & Responsive Design',
          description: 'Semantic HTML structure, CSS box model, selectors, and responsive media queries.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Author semantic, accessible HTML documents',
            'Style layouts using the CSS box model and positioning',
            'Build mobile-first responsive designs with media queries',
          ],
          subtopics: [
            { id: 'm1-web-html-css-1', title: 'HTML structure and semantic elements' },
            { id: 'm1-web-html-css-2', title: 'CSS selectors, box model, and positioning' },
            { id: 'm1-web-html-css-3', title: 'Responsive design and media queries' },
          ],
          resources: [
            { title: 'MDN Learn Web Development', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'Docs' },
          ],
        },
        {
          id: 'm1-web-frameworks',
          title: 'Bootstrap & Tailwind CSS',
          description: 'Component-based styling with Bootstrap and utility-first styling with Tailwind CSS.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['HTML, CSS & Responsive Design'],
          learningObjectives: [
            'Understand Bootstrap grid system and utility classes',
            'Build custom responsive UIs rapidly with Tailwind CSS',
          ],
          subtopics: [
            { id: 'm1-web-frameworks-1', title: 'Bootstrap grid and components' },
            { id: 'm1-web-frameworks-2', title: 'Tailwind CSS utility classes and responsive prefixes' },
            { id: 'm1-web-frameworks-3', title: 'Tailwind theme customization' },
          ],
          resources: [
            { title: 'Tailwind CSS Documentation', url: 'https://tailwindcss.com/docs', type: 'Docs' },
          ],
        },
        {
          id: 'm1-tooling-git-npm',
          title: 'Git, GitHub & npm Package Management',
          description: 'Version control workflows, remote collaboration on GitHub, and Node package management.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Track changes, branch, merge, and resolve conflicts with Git',
            'Collaborate via GitHub pull requests and issues',
            'Manage JavaScript dependencies and scripts with npm',
          ],
          subtopics: [
            { id: 'm1-tooling-git-npm-1', title: 'Git basics (init, add, commit, status, log)' },
            { id: 'm1-tooling-git-npm-2', title: 'Branching, merging, and GitHub pull requests' },
            { id: 'm1-tooling-git-npm-3', title: 'npm and package.json management' },
          ],
          resources: [
            { title: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
