import { Module } from '@/types/curriculum';

export const module04: Module = {
  id: 'mod-04',
  number: '04',
  title: 'Frontend Development',
  shortTitle: 'Frontend',
  description:
    'Modern web engineering with HTML5, CSS3, TypeScript, React, Next.js App Router, performance optimization, accessibility, and frontend security.',
  chapters: [
    {
      id: 'm4-c1-web-ts',
      title: 'Modern HTML5, CSS3 & TypeScript',
      description: 'Layout systems, responsive UI, JavaScript DOM engineering, and strict TypeScript.',
      topics: [
        {
          id: 'm4-html-css-layout',
          title: 'HTML5, CSS3, Flexbox, Grid & Responsive Design',
          description: 'Modern semantic HTML5, CSS3 custom properties, Flexbox, CSS Grid, and responsive breakpoints.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Build complex 1D and 2D layouts using Flexbox and CSS Grid',
            'Use fluid units, clamp(), and responsive media queries',
          ],
          subtopics: [
            { id: 'm4-html-css-layout-1', title: 'HTML5 semantic tags and forms' },
            { id: 'm4-html-css-layout-2', title: 'CSS3 variables, transitions, and Flexbox' },
            { id: 'm4-html-css-layout-3', title: 'CSS Grid layout patterns' },
            { id: 'm4-html-css-layout-4', title: 'Responsive design and fluid typography' },
          ],
          resources: [
            { title: 'CSS-Tricks Complete Guide to Flexbox', url: 'https://css-tricks.com/snippets/css/a-guide-to-flexbox/', type: 'Guide' },
            { title: 'CSS-Tricks Complete Guide to Grid', url: 'https://css-tricks.com/snippets/css/complete-guide-grid/', type: 'Guide' },
          ],
        },
        {
          id: 'm4-js-frontend',
          title: 'JavaScript Frontend Development',
          description: 'Browser APIs, client-side storage, history API, and interactive UI state without frameworks.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['HTML5, CSS3, Flexbox, Grid & Responsive Design'],
          learningObjectives: [
            'Manage browser storage (localStorage, sessionStorage) safely',
            'Handle debouncing, throttling, and IntersectionObserver',
          ],
          subtopics: [
            { id: 'm4-js-frontend-1', title: 'Browser storage (localStorage, sessionStorage)' },
            { id: 'm4-js-frontend-2', title: 'Debouncing, throttling, and event patterns' },
            { id: 'm4-js-frontend-3', title: 'IntersectionObserver and Web APIs' },
          ],
          resources: [
            { title: 'MDN Web APIs', url: 'https://developer.mozilla.org/en-US/docs/Web/API', type: 'Docs' },
          ],
        },
        {
          id: 'm4-typescript',
          title: 'TypeScript',
          description: 'Static typing, interfaces, type aliases, unions, narrowing, and TypeScript configuration.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['JavaScript Frontend Development'],
          learningObjectives: [
            'Model domain data with interfaces, union types, and discriminated unions',
            'Use type narrowing and strict tsconfig settings',
          ],
          subtopics: [
            { id: 'm4-typescript-1', title: 'Primitive, union, and intersection types' },
            { id: 'm4-typescript-2', title: 'Interfaces, type aliases, and enums' },
            { id: 'm4-typescript-3', title: 'Type narrowing and type guards' },
          ],
          resources: [
            { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html', type: 'Docs' },
          ],
        },
        {
          id: 'm4-ts-advanced',
          title: 'Advanced TypeScript',
          description: 'Generics, utility types, conditional types, mapped types, and type-safe API contracts.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['TypeScript'],
          learningObjectives: [
            'Write reusable generic functions, constraints, and mapped types',
            'Leverage Partial, Pick, Omit, Record, ReturnType, and infer',
          ],
          subtopics: [
            { id: 'm4-ts-advanced-1', title: 'Generics and generic constraints' },
            { id: 'm4-ts-advanced-2', title: 'Utility types (Pick, Omit, Partial, Record)' },
            { id: 'm4-ts-advanced-3', title: 'Conditional, mapped, and template literal types' },
          ],
          resources: [
            { title: 'TypeScript Type Manipulation', url: 'https://www.typescriptlang.org/docs/handbook/2/types-from-types.html', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm4-c2-react',
      title: 'React Ecosystem & State Management',
      description: 'Component architecture, hooks, routing, forms, and scalable state libraries.',
      topics: [
        {
          id: 'm4-react-core',
          title: 'React Components, Props & State Management',
          description: 'JSX, component composition, unidirectional data flow, and lifting state up.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['TypeScript'],
          learningObjectives: [
            'Build typed, reusable React components with props and children',
            'Manage local state and controlled vs uncontrolled inputs',
          ],
          subtopics: [
            { id: 'm4-react-core-1', title: 'React components, JSX, and typed props' },
            { id: 'm4-react-core-2', title: 'State management and lifting state up' },
            { id: 'm4-react-core-3', title: 'Conditional rendering and list keys' },
          ],
          resources: [
            { title: 'React Official Docs', url: 'https://react.dev/learn', type: 'Docs' },
          ],
        },
        {
          id: 'm4-react-hooks',
          title: 'React Hooks & Context API',
          description: 'useState, useEffect, useRef, useMemo, useCallback, custom hooks, and Context API.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['React Components, Props & State Management'],
          learningObjectives: [
            'Avoid stale closures and unnecessary effect runs',
            'Extract reusable logic into custom hooks and share state via Context',
          ],
          subtopics: [
            { id: 'm4-react-hooks-1', title: 'useState, useEffect, and cleanup functions' },
            { id: 'm4-react-hooks-2', title: 'useRef, useMemo, and useCallback' },
            { id: 'm4-react-hooks-3', title: 'Custom hooks and Context API' },
          ],
          resources: [
            { title: 'React Hooks Reference', url: 'https://react.dev/reference/react/hooks', type: 'Docs' },
          ],
        },
        {
          id: 'm4-react-routing-forms',
          title: 'React Router & Form Handling',
          description: 'Client-side routing, nested layouts, validation schemas, and accessible form handling.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['React Hooks & Context API'],
          learningObjectives: [
            'Configure nested routes, dynamic params, and protected routes',
            'Validate complex forms with React Hook Form and Zod',
          ],
          subtopics: [
            { id: 'm4-react-routing-forms-1', title: 'React Router (routes, params, navigation)' },
            { id: 'm4-react-routing-forms-2', title: 'Form handling, validation, and error states' },
          ],
          resources: [
            { title: 'React Hook Form Docs', url: 'https://react-hook-form.com/', type: 'Docs' },
          ],
        },
        {
          id: 'm4-react-global-state',
          title: 'Redux Toolkit or Zustand & Advanced React',
          description: 'Global client stores, middleware, React Fiber reconciliation, portals, and error boundaries.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['React Hooks & Context API'],
          learningObjectives: [
            'Architect global stores using Zustand or Redux Toolkit slices',
            'Use Error Boundaries, Suspense, and React.memo effectively',
          ],
          subtopics: [
            { id: 'm4-react-global-state-1', title: 'Redux Toolkit slices or Zustand stores' },
            { id: 'm4-react-global-state-2', title: 'Advanced React (Suspense, Error Boundaries, Portals)' },
            { id: 'm4-react-global-state-3', title: 'Reconciliation and render optimization' },
          ],
          resources: [
            { title: 'Zustand Documentation', url: 'https://zustand.docs.pmnd.rs/', type: 'Docs' },
          ],
        },
      ],
    },
    {
      id: 'm4-c3-nextjs-quality',
      title: 'Next.js, Performance, Accessibility & Security',
      description: 'Full-featured Next.js App Router architecture, rendering strategies, and web quality.',
      topics: [
        {
          id: 'm4-nextjs-router',
          title: 'Next.js Fundamentals, App Router & Components',
          description: 'File-based routing, layouts, Server Components vs Client Components, and navigation.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['React Hooks & Context API'],
          learningObjectives: [
            'Structure routes, layouts, loading, and error boundaries in App Router',
            'Choose correctly between Server Components and Client Components',
          ],
          subtopics: [
            { id: 'm4-nextjs-router-1', title: 'Next.js fundamentals and project structure' },
            { id: 'm4-nextjs-router-2', title: 'App Router (layouts, dynamic routes, route groups)' },
            { id: 'm4-nextjs-router-3', title: 'Server Components vs Client Components' },
          ],
          resources: [
            { title: 'Next.js App Router Docs', url: 'https://nextjs.org/docs/app', type: 'Docs' },
          ],
        },
        {
          id: 'm4-nextjs-rendering',
          title: 'SSR, Static Generation & Caching',
          description: 'Server-side rendering, static site generation, ISR, and Next.js caching layers.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Next.js Fundamentals, App Router & Components'],
          learningObjectives: [
            'Understand SSR, SSG, and Incremental Static Regeneration trade-offs',
            'Configure fetch caching, revalidation, and dynamic rendering',
          ],
          subtopics: [
            { id: 'm4-nextjs-rendering-1', title: 'Server-side rendering (SSR)' },
            { id: 'm4-nextjs-rendering-2', title: 'Static generation (SSG) and ISR' },
            { id: 'm4-nextjs-rendering-3', title: 'Caching and revalidation strategies' },
          ],
          resources: [
            { title: 'Next.js Caching Guide', url: 'https://nextjs.org/docs/app/building-your-application/caching', type: 'Docs' },
          ],
        },
        {
          id: 'm4-frontend-quality',
          title: 'Performance Optimization, Accessibility & Frontend Security',
          description: 'Core Web Vitals, code splitting, WCAG accessibility, XSS/CSRF prevention, and CSP.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Next.js Fundamentals, App Router & Components'],
          learningObjectives: [
            'Improve LCP, INP, and CLS with lazy loading and bundle analysis',
            'Build keyboard-navigable, ARIA-compliant UIs',
            'Mitigate XSS, clickjacking, and unsafe token storage on the frontend',
          ],
          subtopics: [
            { id: 'm4-frontend-quality-1', title: 'Performance optimization & Core Web Vitals' },
            { id: 'm4-frontend-quality-2', title: 'Accessibility (ARIA, keyboard nav, contrast)' },
            { id: 'm4-frontend-quality-3', title: 'Frontend security (XSS, CSRF, CSP headers)' },
          ],
          resources: [
            { title: 'web.dev Learn Performance & Accessibility', url: 'https://web.dev/learn', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
