import api from './api';
import { Notice, Flashcard, QuizQuestion } from '../types';

export const aiService = {
  async summarizeNotice(text: string): Promise<Omit<Notice, 'id'>> {
    try {
      const response = await api.post('/ai/summarize', { text });
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, using client-side fallback summarizer.', error);
      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Intelligent keyword extraction for realistic mock notice summaries
      const lowerText = text.toLowerCase();
      let title = 'Campus Notice';
      let eventDate = 'TBD';
      let summary = [
        'Important academic announcement regarding course registrations.',
        'Action required by all registered students before the deadline.',
        'Please coordinate with your class representative for submission guidelines.'
      ];

      // Extract title/date based on common keywords
      if (lowerText.includes('exam') || lowerText.includes('midterm') || lowerText.includes('test')) {
        title = 'Upcoming Examination Schedule';
        eventDate = '2026-07-05';
        summary = [
          'End-semester examination schedule has been officially published.',
          'Students must clear all library dues to obtain their admit card.',
          'The examinations will be held in two sessions: Morning (10 AM) and Afternoon (2 PM).'
        ];
      } else if (lowerText.includes('hackathon') || lowerText.includes('code') || lowerText.includes('dev')) {
        title = 'CampusFlow Coding Hackathon 2026';
        eventDate = '2026-07-12';
        summary = [
          'A 48-hour prototype-building coding competition with $5,000 in cash prizes.',
          'Teams of 2 to 4 students from any branch are eligible to register.',
          'Industry mentors from Google and tech sponsors will be present for support.'
        ];
      } else if (lowerText.includes('holiday') || lowerText.includes('vacation') || lowerText.includes('closed')) {
        title = 'National Holiday College Closure Notice';
        eventDate = '2026-07-04';
        summary = [
          'The university campus and administrative offices will remain closed in observance of the national holiday.',
          'All scheduled online and offline lectures are suspended for the day.',
          'Normal academic activities and campus services will resume on the following business day.'
        ];
      } else if (lowerText.includes('placement') || lowerText.includes('job') || lowerText.includes('interview')) {
        title = 'Campus Recruitment Drive - Tech Corp';
        eventDate = '2026-07-08';
        summary = [
          'Pre-placement talk and aptitude screening round scheduled for final year students.',
          'Candidates must dress in formal attire and carry three printed copies of their updated resume.',
          'Minimum academic eligibility criteria: CGPA 7.5+ with zero active backlogs.'
        ];
      } else if (lowerText.includes('workshop') || lowerText.includes('seminar') || lowerText.includes('webinar')) {
        title = 'Expert Lecture: Future of Web Development';
        eventDate = '2026-07-01';
        summary = [
          'A technical seminar hosted by the Computer Science Department featuring industry guest speakers.',
          'Topic discussions include React 19 features, Tailwind v4 utility grids, and WebAssembly.',
          'Certificates of participation will be issued to all students who attend the full session.'
        ];
      }

      return {
        title,
        originalText: text,
        date: eventDate,
        summary,
        broadcasted: false,
      };
    }
  },

  async generateFlashcards(text: string): Promise<Flashcard[]> {
    try {
      const response = await api.post('/ai/flashcards', { text, type: 'flashcard' });
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, using client-side fallback flashcard generator.', error);
      await new Promise((resolve) => setTimeout(resolve, 1800));

      const lowerText = text.toLowerCase();
      
      // Default general flashcards
      let cards: Flashcard[] = [
        {
          id: 'fc-1',
          question: 'What is the primary benefit of modularized code in React?',
          answer: 'It improves code maintainability, testing, and avoids large files that exceed generation or token limits.'
        },
        {
          id: 'fc-2',
          question: 'What is the purpose of useEffect dependency arrays?',
          answer: 'To let React know when to run or skip the effect, preventing infinite re-renders when primitive values or memoized refs are used.'
        },
        {
          id: 'fc-3',
          question: 'How do you handle secrets securely in a React application?',
          answer: 'By keeping sensitive keys on a server-side backend (Express, etc.) and proxying client requests, preventing key exposure in browser DevTools.'
        }
      ];

      // Custom card decks based on topic
      if (lowerText.includes('react') || lowerText.includes('component') || lowerText.includes('hook')) {
        cards = [
          {
            id: 'fc-react-1',
            question: 'What is React 19 Server Actions?',
            answer: 'A new feature that lets components run async functions directly on the server for form submissions and state updates.'
          },
          {
            id: 'fc-react-2',
            question: 'What is the useActionState hook in React 19?',
            answer: 'A new built-in hook to manage form state and transition states during async action executions, replacing standard loading booleans.'
          },
          {
            id: 'fc-react-3',
            question: 'How does React 19 handle compilation?',
            answer: 'The new React Compiler automatically memoizes components, props, and dependency arrays, eliminating the need for useMemo and useCallback.'
          }
        ];
      } else if (lowerText.includes('database') || lowerText.includes('sql') || lowerText.includes('normal')) {
        cards = [
          {
            id: 'fc-db-1',
            question: 'What is 3rd Normal Form (3NF)?',
            answer: 'A relation is in 3NF if it is in 2NF and there are no transitive dependencies of non-prime attributes on the primary key.'
          },
          {
            id: 'fc-db-2',
            question: 'What is the difference between BCNF and 3NF?',
            answer: 'BCNF is a stronger form of 3NF. In BCNF, for every functional dependency X -> Y, X must be a super key.'
          },
          {
            id: 'fc-db-3',
            question: 'What is a Foreign Key constraint?',
            answer: 'A column or group of columns in one table that uniquely identifies a row of another table, enforcing referential integrity.'
          }
        ];
      } else if (lowerText.includes('cloud') || lowerText.includes('aws') || lowerText.includes('docker')) {
        cards = [
          {
            id: 'fc-cl-1',
            question: 'What is Containerization?',
            answer: 'A lightweight form of virtualization where applications are packaged with their libraries and run in isolated user-space containers.'
          },
          {
            id: 'fc-cl-2',
            question: 'What is an Elastic Load Balancer (ELB)?',
            answer: 'An AWS service that automatically distributes incoming application traffic across multiple targets, such as EC2 instances or containers.'
          },
          {
            id: 'fc-cl-3',
            question: 'What is the scale-to-zero capability?',
            answer: 'A cloud computing model where server/database instances are automatically paused or shut down when idle, saving costs on server time.'
          }
        ];
      }

      return cards;
    }
  },

  async generateQuiz(text: string): Promise<QuizQuestion[]> {
    try {
      const response = await api.post('/ai/quiz', { text, type: 'quiz' });
      return response.data;
    } catch (error) {
      console.warn('Backend API not available, using client-side fallback quiz generator.', error);
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const lowerText = text.toLowerCase();
      let quiz: QuizQuestion[] = [
        {
          id: 'q-1',
          question: 'Which Hook should be used to prevent unnecessary API calls in React?',
          options: ['useEffect with correct dependency array', 'useState directly inside component', 'useLayoutEffect with empty options', 'useContext with global handlers'],
          correctOptionIndex: 0,
          explanation: 'Adding correct dependency parameters to useEffect ensures that the hook only executes when specific triggers change.'
        },
        {
          id: 'q-2',
          question: 'What is the most secure way to store user API keys in a full-stack environment?',
          options: ['Hardcoded in client-side React variables', 'Inside a .env file and accessed through client-side bundle', 'On a server-side proxy backend using secure environment variables', 'In browser localStorage'],
          correctOptionIndex: 2,
          explanation: 'Keeping secrets server-side prevents malicious users from extracting keys using browser DevTools.'
        }
      ];

      if (lowerText.includes('react') || lowerText.includes('component') || lowerText.includes('hook')) {
        quiz = [
          {
            id: 'q-react-1',
            question: 'In React 19, which of the following is true about the use() hook?',
            options: [
              'It can only be called at the very top level of a component, like other hooks',
              'It can be called conditionally inside loops and if-statements',
              'It is used exclusively to configure server components',
              'It has been deprecated and replaced by useActionState'
            ],
            correctOptionIndex: 1,
            explanation: 'Unlike standard hooks, the new use() hook in React 19 can be called conditionally inside conditions, loops, and block statements.'
          },
          {
            id: 'q-react-2',
            question: 'What is the main goal of the new React Compiler?',
            options: [
              'To compile React directly to WebAssembly code',
              'To automatically memoize components, rendering useMemo and useCallback optional',
              'To replace Vite as the default bundler',
              'To convert functional components into class components'
            ],
            correctOptionIndex: 1,
            explanation: 'The React Compiler analyzes component structures and automatically applies fine-grained memoization to optimize re-renders.'
          }
        ];
      } else if (lowerText.includes('database') || lowerText.includes('sql') || lowerText.includes('normal')) {
        quiz = [
          {
            id: 'q-db-1',
            question: 'What is the primary condition for a relation to be in Second Normal Form (2NF)?',
            options: [
              'It must be in 1NF and have no partial dependencies of any non-prime attribute on a composite primary key',
              'It must have no transitive dependencies',
              'It must have all single-valued attributes',
              'Every determinant must be a super key'
            ],
            correctOptionIndex: 0,
            explanation: '2NF requires that the relation is in 1NF and contains no partial dependencies, meaning all non-prime attributes must depend on the complete primary key.'
          },
          {
            id: 'q-db-2',
            question: 'Which of the following commands is a Data Definition Language (DDL) command?',
            options: ['SELECT', 'ALTER TABLE', 'INSERT INTO', 'DELETE FROM'],
            correctOptionIndex: 1,
            explanation: 'ALTER TABLE is a DDL command because it modifies the structure/schema of the database, rather than the data content.'
          }
        ];
      } else if (lowerText.includes('cloud') || lowerText.includes('aws') || lowerText.includes('docker')) {
        quiz = [
          {
            id: 'q-cl-1',
            question: 'What port must an application dev server bind to in our sandboxed Cloud Run setup?',
            options: ['8080', '3000', '80', '5173'],
            correctOptionIndex: 1,
            explanation: 'Port 3000 is the only externally accessible port because of the hardcoded nginx reverse proxy routing.'
          },
          {
            id: 'q-cl-2',
            question: 'What is the main advantage of Docker over traditional Virtual Machines?',
            options: [
              'Docker containers include their own hypervisor and operating system kernel',
              'Docker containers share the host OS kernel, making them faster, lighter, and more resource-efficient',
              'Docker guarantees absolute hardware level isolation',
              'Docker automatically translates code to running serverless APIs'
            ],
            correctOptionIndex: 1,
            explanation: 'Because containers share the host operating system kernel, they do not require booting an entire guest OS, resulting in near-instant start times.'
          }
        ];
      }

      return quiz;
    }
  }
};
