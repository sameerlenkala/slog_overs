import { QuizQuestion } from '@/lib/types';

export const quizData: Record<string, QuizQuestion[]> = {
  dsa: [
    {
      id: 'dsa-q1',
      q: 'What is the time complexity of binary search on a sorted array of n elements?',
      choices: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
      answer: 1,
    },
    {
      id: 'dsa-q2',
      q: 'Which data structure is used in BFS traversal of a graph?',
      choices: ['Stack', 'Queue', 'Heap', 'Linked List'],
      answer: 1,
    },
    {
      id: 'dsa-q3',
      q: 'What is the worst-case time complexity of QuickSort?',
      choices: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'],
      answer: 1,
    },
    {
      id: 'dsa-q4',
      q: 'In a min-heap, the parent node is always _____ the child nodes.',
      choices: ['Greater than', 'Less than or equal to', 'Equal to', 'Unrelated to'],
      answer: 1,
    },
    {
      id: 'dsa-q5',
      q: 'Two Sum problem is most efficiently solved using which data structure?',
      choices: ['Array', 'Stack', 'Hash Map', 'Tree'],
      answer: 2,
    },
  ],
  dbms: [
    {
      id: 'dbms-q1',
      q: 'Which normal form eliminates transitive dependencies?',
      choices: ['1NF', '2NF', '3NF', 'BCNF'],
      answer: 2,
    },
    {
      id: 'dbms-q2',
      q: 'What does ACID stand for?',
      choices: [
        'Atomicity, Consistency, Isolation, Durability',
        'Atomicity, Concurrency, Integrity, Data',
        'Access, Control, Indexing, Deployment',
        'Aggregation, Consistency, Indexing, Distribution',
      ],
      answer: 0,
    },
    {
      id: 'dbms-q3',
      q: 'Which JOIN returns all rows from both tables, filling NULLs where no match?',
      choices: ['INNER JOIN', 'LEFT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'],
      answer: 2,
    },
    {
      id: 'dbms-q4',
      q: 'An index on a column speeds up:',
      choices: ['INSERT operations', 'SELECT with WHERE clause', 'DELETE operations', 'UPDATE operations'],
      answer: 1,
    },
    {
      id: 'dbms-q5',
      q: 'Which isolation level prevents dirty reads but allows non-repeatable reads?',
      choices: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'],
      answer: 1,
    },
  ],
  os: [
    {
      id: 'os-q1',
      q: 'Which scheduling algorithm has the lowest average waiting time?',
      choices: ['FCFS', 'Round Robin', 'SJF', 'Priority Scheduling'],
      answer: 2,
    },
    {
      id: 'os-q2',
      q: 'A deadlock requires which four conditions to occur?',
      choices: [
        'Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait',
        'Starvation, Aging, Preemption, Context Switch',
        'Multiprogramming, Paging, Segmentation, Swapping',
        'Cache Miss, TLB Miss, Page Fault, Thrashing',
      ],
      answer: 0,
    },
    {
      id: 'os-q3',
      q: 'Virtual memory allows execution of processes that are:',
      choices: [
        'Larger than physical memory',
        'Already in cache',
        'Running in kernel mode',
        'Using no I/O',
      ],
      answer: 0,
    },
  ],
  networking: [
    {
      id: 'net-q1',
      q: 'TCP three-way handshake uses which sequence?',
      choices: ['SYN → ACK → FIN', 'SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'GET → POST → PUT'],
      answer: 1,
    },
    {
      id: 'net-q2',
      q: 'Which layer of the OSI model does HTTP operate on?',
      choices: ['Transport', 'Network', 'Application', 'Session'],
      answer: 2,
    },
    {
      id: 'net-q3',
      q: 'What does DNS resolve?',
      choices: ['IP to MAC address', 'Domain name to IP address', 'Port to process ID', 'URL to HTML'],
      answer: 1,
    },
  ],
  systemDesign: [
    {
      id: 'sd-q1',
      q: 'Consistent hashing is used primarily to:',
      choices: [
        'Encrypt data in transit',
        'Distribute load evenly with minimal remapping on node changes',
        'Compress large payloads',
        'Authenticate API requests',
      ],
      answer: 1,
    },
    {
      id: 'sd-q2',
      q: 'CAP theorem states a distributed system cannot simultaneously guarantee:',
      choices: [
        'Speed, Accuracy, Availability',
        'Consistency, Availability, Partition Tolerance',
        'Caching, Authentication, Performance',
        'Redundancy, Replication, Routing',
      ],
      answer: 1,
    },
    {
      id: 'sd-q3',
      q: 'Which pattern is best for decoupling microservices via async communication?',
      choices: ['REST API', 'Message Queue', 'Monolith', 'GraphQL'],
      answer: 1,
    },
  ],
};
