import { Module } from '@/types/curriculum';

export const module02: Module = {
  id: 'mod-02',
  number: '02',
  title: 'Data Structures and Algorithms',
  shortTitle: 'DSA',
  description:
    'Problem-solving mastery from complexity analysis and linear structures to trees, graphs, dynamic programming, and advanced algorithmic patterns.',
  chapters: [
    {
      id: 'm2-c1-foundations',
      title: 'Complexity & Linear Fundamentals',
      description: 'Asymptotic analysis, arrays, strings, hashing, and sorting.',
      topics: [
        {
          id: 'm2-complexity',
          title: 'Time and Space Complexity',
          description: 'Big-O, Omega, Theta notations, recurrence relations, and memory trade-offs.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: [],
          learningObjectives: [
            'Analyze worst, average, and best-case runtime complexity',
            'Identify auxiliary space vs total space usage',
          ],
          subtopics: [
            { id: 'm2-complexity-1', title: 'Big-O, Omega, and Theta notation' },
            { id: 'm2-complexity-2', title: 'Loop and recursion complexity analysis' },
            { id: 'm2-complexity-3', title: 'Amortized analysis and space-time trade-offs' },
          ],
          resources: [
            { title: 'Striver A2Z DSA Sheet', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/', type: 'Course' },
          ],
        },
        {
          id: 'm2-arrays',
          title: 'Arrays',
          description: 'Contiguous memory arrays, in-place transformations, subarray techniques, and matrix traversal.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Time and Space Complexity'],
          learningObjectives: [
            'Perform traversal, insertion, deletion, and rotation in-place',
            'Solve Kadane maximum subarray and Dutch National Flag problems',
          ],
          subtopics: [
            { id: 'm2-arrays-1', title: 'Array traversal, insertion, and deletion' },
            { id: 'm2-arrays-2', title: 'Array rotation and reversal techniques' },
            { id: 'm2-arrays-3', title: 'Kadane algorithm and subarray sums' },
            { id: 'm2-arrays-4', title: '2D matrix traversal and spiral/rotate patterns' },
          ],
          resources: [
            { title: 'NeetCode Arrays & Hashing', url: 'https://neetcode.io/roadmap', type: 'Practice' },
          ],
        },
        {
          id: 'm2-strings',
          title: 'Strings',
          description: 'String manipulation, palindromes, anagrams, and pattern matching.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Arrays'],
          learningObjectives: [
            'Use character frequency arrays and hash maps for string problems',
            'Implement palindrome checks and substring search basics',
          ],
          subtopics: [
            { id: 'm2-strings-1', title: 'String manipulation and immutability' },
            { id: 'm2-strings-2', title: 'Anagrams, palindromes, and frequency counting' },
            { id: 'm2-strings-3', title: 'String matching (Rabin-Karp / KMP overview)' },
          ],
          resources: [
            { title: 'LeetCode String Problems', url: 'https://leetcode.com/tag/string/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-hashing',
          title: 'Hashing',
          description: 'Hash functions, collision resolution, hash maps, and hash sets for O(1) lookups.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Arrays'],
          learningObjectives: [
            'Understand hash collisions, chaining, and open addressing',
            'Optimize O(n^2) lookup problems to O(n) using HashMap/HashSet',
          ],
          subtopics: [
            { id: 'm2-hashing-1', title: 'Hash tables and collision resolution' },
            { id: 'm2-hashing-2', title: 'Frequency maps and Two Sum patterns' },
            { id: 'm2-hashing-3', title: 'Grouping, longest consecutive sequence, and sets' },
          ],
          resources: [
            { title: 'Visualgo Hash Table', url: 'https://visualgo.net/en/hashtable', type: 'Guide' },
          ],
        },
        {
          id: 'm2-sorting',
          title: 'Sorting Algorithms',
          description: 'Comparison and non-comparison sorting algorithms, stability, and custom comparators.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Arrays'],
          learningObjectives: [
            'Implement Merge Sort and Quick Sort',
            'Compare time/space complexity and stability across sorting algorithms',
          ],
          subtopics: [
            { id: 'm2-sorting-1', title: 'Bubble, selection, and insertion sort' },
            { id: 'm2-sorting-2', title: 'Merge sort and inversion count' },
            { id: 'm2-sorting-3', title: 'Quick sort and partition schemes' },
            { id: 'm2-sorting-4', title: 'Counting sort, radix sort, and custom comparators' },
          ],
          resources: [
            { title: 'Visualgo Sorting', url: 'https://visualgo.net/en/sorting', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm2-c2-patterns',
      title: 'Search & Array Patterns',
      description: 'Binary search, two pointers, sliding window, and prefix sum techniques.',
      topics: [
        {
          id: 'm2-binary-search',
          title: 'Binary Search',
          description: 'Classic binary search, lower/upper bounds, rotated arrays, and binary search on answers.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Sorting Algorithms'],
          learningObjectives: [
            'Write bug-free binary search on sorted arrays and rotated arrays',
            'Apply binary search on monotonic answer spaces',
          ],
          subtopics: [
            { id: 'm2-binary-search-1', title: 'Classic binary search and boundary conditions' },
            { id: 'm2-binary-search-2', title: 'Lower bound, upper bound, and rotated arrays' },
            { id: 'm2-binary-search-3', title: 'Binary search on answers (allocation, Koko)' },
            { id: 'm2-binary-search-4', title: 'Binary search in 2D matrices' },
          ],
          resources: [
            { title: 'LeetCode Binary Search Study Plan', url: 'https://leetcode.com/studyplan/binary-search/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-two-pointers',
          title: 'Two Pointers',
          description: 'Opposite-direction and same-direction pointers for sorted arrays and partitioning.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Arrays', 'Sorting Algorithms'],
          learningObjectives: [
            'Solve 2-Sum sorted, 3-Sum, and Container With Most Water',
            'Partition arrays in-place using fast/slow pointers',
          ],
          subtopics: [
            { id: 'm2-two-pointers-1', title: 'Opposite-end pointers (2-Sum, 3-Sum)' },
            { id: 'm2-two-pointers-2', title: 'Fast and slow pointers (deduplication, partitioning)' },
            { id: 'm2-two-pointers-3', title: 'Trapping rain water and container problems' },
          ],
          resources: [
            { title: 'NeetCode Two Pointers', url: 'https://neetcode.io/roadmap', type: 'Practice' },
          ],
        },
        {
          id: 'm2-sliding-window',
          title: 'Sliding Window',
          description: 'Fixed-size and variable-size contiguous window optimization.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Two Pointers', 'Hashing'],
          learningObjectives: [
            'Maintain window invariants with hash maps or counters',
            'Solve longest/shortest substring problems in O(n)',
          ],
          subtopics: [
            { id: 'm2-sliding-window-1', title: 'Fixed-size sliding window' },
            { id: 'm2-sliding-window-2', title: 'Variable-size window (expand and shrink)' },
            { id: 'm2-sliding-window-3', title: 'Sliding window with frequency maps' },
          ],
          resources: [
            { title: 'LeetCode Sliding Window', url: 'https://leetcode.com/tag/sliding-window/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-prefix-sums',
          title: 'Prefix Sums',
          description: '1D and 2D prefix sums, difference arrays, and prefix-hash subarray counting.',
          difficulty: 'Easy',
          priority: 'Core',
          prerequisites: ['Arrays', 'Hashing'],
          learningObjectives: [
            'Answer range sum queries in O(1) after O(n) preprocessing',
            'Combine prefix sums with hash maps for Subarray Sum Equals K',
          ],
          subtopics: [
            { id: 'm2-prefix-sums-1', title: '1D prefix sums and range queries' },
            { id: 'm2-prefix-sums-2', title: 'Prefix sum + HashMap (Subarray Sum Equals K)' },
            { id: 'm2-prefix-sums-3', title: '2D prefix sums and difference arrays' },
          ],
          resources: [
            { title: 'USACO Guide Prefix Sums', url: 'https://usaco.guide/silver/prefix-sums', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm2-c3-linear-structures',
      title: 'Linked Lists, Stacks & Queues',
      description: 'Pointer-based structures, LIFO/FIFO abstractions, and monotonic patterns.',
      topics: [
        {
          id: 'm2-linked-lists',
          title: 'Linked Lists',
          description: 'Singly and doubly linked lists, cycle detection, reversal, and LRU cache design.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Two Pointers'],
          learningObjectives: [
            'Reverse linked lists iteratively and recursively',
            'Detect cycles and find intersection/middle nodes with Floyd algorithm',
          ],
          subtopics: [
            { id: 'm2-linked-lists-1', title: 'Singly and doubly linked list operations' },
            { id: 'm2-linked-lists-2', title: 'Reversal and merging sorted lists' },
            { id: 'm2-linked-lists-3', title: 'Cycle detection (Floyd tortoise and hare)' },
            { id: 'm2-linked-lists-4', title: 'LRU Cache (Doubly Linked List + HashMap)' },
          ],
          resources: [
            { title: 'Visualgo Linked List', url: 'https://visualgo.net/en/list', type: 'Guide' },
          ],
        },
        {
          id: 'm2-stacks',
          title: 'Stacks',
          description: 'LIFO stack operations, expression evaluation, and monotonic stack patterns.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Arrays'],
          learningObjectives: [
            'Solve balanced parentheses and expression evaluation problems',
            'Apply monotonic stacks for next greater element and histogram area',
          ],
          subtopics: [
            { id: 'm2-stacks-1', title: 'Stack implementation and Min Stack' },
            { id: 'm2-stacks-2', title: 'Valid parentheses and expression parsing' },
            { id: 'm2-stacks-3', title: 'Monotonic stack (Next Greater Element, Histogram)' },
          ],
          resources: [
            { title: 'LeetCode Stack Tag', url: 'https://leetcode.com/tag/stack/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-queues',
          title: 'Queues & Deques',
          description: 'FIFO queues, circular buffers, double-ended queues, and sliding window maximum.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Stacks'],
          learningObjectives: [
            'Implement circular queues and queue-using-stacks',
            'Use monotonic deques for sliding window maximum',
          ],
          subtopics: [
            { id: 'm2-queues-1', title: 'Queue and circular queue implementation' },
            { id: 'm2-queues-2', title: 'Deque and sliding window maximum' },
          ],
          resources: [
            { title: 'LeetCode Queue Tag', url: 'https://leetcode.com/tag/queue/', type: 'Practice' },
          ],
        },
      ],
    },
    {
      id: 'm2-c4-recursion-trees',
      title: 'Recursion, Backtracking, Trees & Heaps',
      description: 'Recursive state spaces, hierarchical tree traversals, BSTs, and priority queues.',
      topics: [
        {
          id: 'm2-recursion',
          title: 'Recursion',
          description: 'Recursive thinking, base cases, recursion trees, and divide-and-conquer.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Time and Space Complexity'],
          learningObjectives: [
            'Model problems using recurrence relations and state parameters',
            'Avoid stack overflow and redundant subcalls',
          ],
          subtopics: [
            { id: 'm2-recursion-1', title: 'Base cases, recursion tree, and call stack' },
            { id: 'm2-recursion-2', title: 'Subsequences and divide-and-conquer' },
          ],
          resources: [
            { title: 'Striver Recursion Series', url: 'https://takeuforward.org/recursion/introduction-to-recursion-understand-recursion-by-printing-something-n-times/', type: 'Guide' },
          ],
        },
        {
          id: 'm2-backtracking',
          title: 'Backtracking',
          description: 'Exhaustive search with pruning for permutations, combinations, and constraint satisfaction.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Recursion'],
          learningObjectives: [
            'Generate subsets, combinations, and permutations cleanly',
            'Solve N-Queens, Sudoku Solver, and Word Search with pruning',
          ],
          subtopics: [
            { id: 'm2-backtracking-1', title: 'Subsets and combinations' },
            { id: 'm2-backtracking-2', title: 'Permutations and duplicate handling' },
            { id: 'm2-backtracking-3', title: 'Grid search and N-Queens / Sudoku' },
          ],
          resources: [
            { title: 'LeetCode Backtracking', url: 'https://leetcode.com/tag/backtracking/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-trees',
          title: 'Trees (Binary Trees)',
          description: 'DFS/BFS tree traversals, tree properties, LCA, and path problems.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Recursion', 'Queues & Deques'],
          learningObjectives: [
            'Implement Preorder, Inorder, Postorder, and Level-order traversals',
            'Compute height, diameter, LCA, and serialize/deserialize trees',
          ],
          subtopics: [
            { id: 'm2-trees-1', title: 'DFS traversals (Preorder, Inorder, Postorder)' },
            { id: 'm2-trees-2', title: 'BFS level-order and zigzag traversals' },
            { id: 'm2-trees-3', title: 'Height, diameter, balanced check, and views' },
            { id: 'm2-trees-4', title: 'Lowest Common Ancestor (LCA) and path sums' },
            { id: 'm2-trees-5', title: 'Tree construction and serialization' },
          ],
          resources: [
            { title: 'Striver Tree Series', url: 'https://takeuforward.org/binary-tree/binary-tree-traversal-inorder-preorder-postorder/', type: 'Guide' },
          ],
        },
        {
          id: 'm2-bst',
          title: 'Binary Search Trees',
          description: 'BST invariants, search/insert/delete, validation, and kth smallest queries.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Trees (Binary Trees)'],
          learningObjectives: [
            'Validate BST invariants and perform insert/delete operations',
            'Use inorder traversal properties for kth smallest and BST iterator',
          ],
          subtopics: [
            { id: 'm2-bst-1', title: 'BST search, insertion, and deletion' },
            { id: 'm2-bst-2', title: 'Validate BST and kth smallest/largest' },
            { id: 'm2-bst-3', title: 'LCA in BST and BST iterator' },
          ],
          resources: [
            { title: 'Visualgo BST', url: 'https://visualgo.net/en/bst', type: 'Guide' },
          ],
        },
        {
          id: 'm2-heaps',
          title: 'Heaps and Priority Queues',
          description: 'Min/max binary heaps, heapify, top-K patterns, and two-heap medians.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Trees (Binary Trees)'],
          learningObjectives: [
            'Understand heapify O(n) build and O(log n) push/pop',
            'Solve Top-K frequent, Merge K Sorted Lists, and Median from Data Stream',
          ],
          subtopics: [
            { id: 'm2-heaps-1', title: 'Binary heap mechanics and heapify' },
            { id: 'm2-heaps-2', title: 'Top-K elements and K-way merge patterns' },
            { id: 'm2-heaps-3', title: 'Two-heaps pattern (Running Median)' },
          ],
          resources: [
            { title: 'Visualgo Binary Heap', url: 'https://visualgo.net/en/heap', type: 'Guide' },
          ],
        },
      ],
    },
    {
      id: 'm2-c5-advanced',
      title: 'Greedy, Graphs, DP, Tries & Advanced Patterns',
      description: 'Optimization paradigms, graph algorithms, dynamic programming, and prefix trees.',
      topics: [
        {
          id: 'm2-greedy',
          title: 'Greedy Algorithms',
          description: 'Locally optimal choices, interval scheduling, and Huffman/jump game patterns.',
          difficulty: 'Moderate',
          priority: 'Core',
          prerequisites: ['Sorting Algorithms'],
          learningObjectives: [
            'Identify when greedy choice property holds',
            'Solve interval merging, meeting rooms, and jump game problems',
          ],
          subtopics: [
            { id: 'm2-greedy-1', title: 'Interval scheduling and merging' },
            { id: 'm2-greedy-2', title: 'Jump game, gas station, and task scheduling' },
            { id: 'm2-greedy-3', title: 'Greedy proofs and counterexamples' },
          ],
          resources: [
            { title: 'LeetCode Greedy', url: 'https://leetcode.com/tag/greedy/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-graphs',
          title: 'Graphs',
          description: 'Graph representations, BFS/DFS, topological sort, shortest paths, MST, and Union-Find.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Trees (Binary Trees)', 'Heaps and Priority Queues'],
          learningObjectives: [
            'Represent graphs via adjacency lists and matrices',
            'Run BFS, DFS, Kahn topological sort, and cycle detection',
            'Implement Dijkstra, Bellman-Ford, Kruskal/Prim MST, and Disjoint Set Union',
          ],
          subtopics: [
            { id: 'm2-graphs-1', title: 'Graph representations, BFS, and DFS' },
            { id: 'm2-graphs-2', title: 'Cycle detection (directed & undirected) and bipartite check' },
            { id: 'm2-graphs-3', title: 'Topological sort (Kahn & DFS)' },
            { id: 'm2-graphs-4', title: 'Shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall)' },
            { id: 'm2-graphs-5', title: 'Disjoint Set Union (Union-Find) and MST (Kruskal, Prim)' },
          ],
          resources: [
            { title: 'Striver Graph Series', url: 'https://takeuforward.org/graph/striver-graph-series-top-graph-interview-questions/', type: 'Course' },
          ],
        },
        {
          id: 'm2-dp',
          title: 'Dynamic Programming',
          description: 'Memoization, tabulation, 1D/2D DP, knapsack, LIS, LCS, and DP on trees/stocks.',
          difficulty: 'Very Hard',
          priority: 'Core',
          prerequisites: ['Recursion', 'Graphs'],
          learningObjectives: [
            'Convert recursive solutions into top-down memoization and bottom-up tabulation',
            'Optimize space complexity in 1D/2D DP tables',
            'Recognize knapsack, subsequence, grid, partition, and stock DP patterns',
          ],
          subtopics: [
            { id: 'm2-dp-1', title: 'Memoization vs tabulation and 1D DP' },
            { id: 'm2-dp-2', title: 'Grid paths and 2D DP' },
            { id: 'm2-dp-3', title: '0/1 Knapsack, unbounded knapsack, and subsets' },
            { id: 'm2-dp-4', title: 'DP on strings (LCS, Edit Distance)' },
            { id: 'm2-dp-5', title: 'Longest Increasing Subsequence (LIS) and Stock DP' },
            { id: 'm2-dp-6', title: 'Matrix Chain Multiplication / Partition DP' },
          ],
          resources: [
            { title: 'Striver DP Series', url: 'https://takeuforward.org/dynamic-programming/striver-dp-series-dynamic-programming-problems/', type: 'Course' },
          ],
        },
        {
          id: 'm2-tries',
          title: 'Tries (Prefix Trees)',
          description: 'Prefix tree implementation, autocomplete, word search, and bitwise XOR tries.',
          difficulty: 'Hard',
          priority: 'Core',
          prerequisites: ['Trees (Binary Trees)', 'Strings'],
          learningObjectives: [
            'Implement Trie insert, search, and startsWith in O(L)',
            'Solve Word Search II and Maximum XOR of Two Numbers',
          ],
          subtopics: [
            { id: 'm2-tries-1', title: 'Trie node design, insert, and prefix search' },
            { id: 'm2-tries-2', title: 'Trie + DFS (Word Search II) and Bitwise Trie' },
          ],
          resources: [
            { title: 'LeetCode Trie Tag', url: 'https://leetcode.com/tag/trie/', type: 'Practice' },
          ],
        },
        {
          id: 'm2-advanced-patterns',
          title: 'Advanced Problem-Solving Patterns',
          description: 'Bit manipulation, segment trees / Fenwick trees, sweep line, and string KMP/Z-algorithm.',
          difficulty: 'Very Hard',
          priority: 'Advanced / Optional',
          prerequisites: ['Dynamic Programming', 'Graphs'],
          learningObjectives: [
            'Apply bitmasks for subset state compression',
            'Understand Segment Trees and Fenwick Trees for range updates/queries',
          ],
          subtopics: [
            { id: 'm2-advanced-patterns-1', title: 'Bit manipulation and bitmasking' },
            { id: 'm2-advanced-patterns-2', title: 'Sweep line and interval geometry' },
            { id: 'm2-advanced-patterns-3', title: 'Segment Tree & Fenwick Tree (BIT)' },
          ],
          resources: [
            { title: 'CP-Algorithms', url: 'https://cp-algorithms.com/', type: 'Guide' },
          ],
        },
      ],
    },
  ],
};
