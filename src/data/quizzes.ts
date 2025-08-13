export const quizzes = {
  'javascript-basics': {
    id: 'javascript-basics',
    title: 'JavaScript Fundamentals Quiz',
    description: 'Test your knowledge of basic JavaScript concepts',
    questions: [
      {
        question: 'Which of the following is used to declare a variable in JavaScript?',
        options: ['var', 'let', 'const', 'All of the above'],
        correctAnswer: 3
      },
      {
        question: 'What will be the output of: console.log(typeof null)?',
        options: ['null', 'undefined', 'object', 'boolean'],
        correctAnswer: 2
      },
      {
        question: 'Which method is used to add an element to the end of an array?',
        options: ['push()', 'pop()', 'shift()', 'unshift()'],
        correctAnswer: 0
      },
      {
        question: 'What is the correct way to write a JavaScript function?',
        options: [
          'function = myFunction() {}',
          'function myFunction() {}', 
          'function:myFunction() {}',
          'create myFunction() {}'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which operator is used for strict equality comparison in JavaScript?',
        options: ['==', '===', '=', '!='],
        correctAnswer: 1
      }
    ]
  },
  'react-fundamentals': {
    id: 'react-fundamentals',
    title: 'React Basics Quiz',
    description: 'Test your understanding of React concepts and JSX',
    questions: [
      {
        question: 'What is JSX?',
        options: [
          'A JavaScript framework',
          'A syntax extension for JavaScript',
          'A CSS preprocessor',
          'A database library'
        ],
        correctAnswer: 1
      },
      {
        question: 'Which hook is used to manage state in functional components?',
        options: ['useEffect', 'useState', 'useContext', 'useReducer'],
        correctAnswer: 1
      },
      {
        question: 'What is the correct way to pass props to a component?',
        options: [
          '<MyComponent {name: "John"} />',
          '<MyComponent name="John" />',
          '<MyComponent props="name:John" />',
          '<MyComponent [name]="John" />'
        ],
        correctAnswer: 1
      },
      {
        question: 'When does useEffect run by default?',
        options: [
          'Only on component mount',
          'Only on component unmount', 
          'After every render',
          'Only when state changes'
        ],
        correctAnswer: 2
      },
      {
        question: 'What must JSX elements have?',
        options: [
          'A closing tag',
          'A single parent element',
          'An id attribute',
          'A className'
        ],
        correctAnswer: 1
      }
    ]
  },
  'python-basics': {
    id: 'python-basics',
    title: 'Python Programming Quiz',
    description: 'Test your Python programming knowledge',
    questions: [
      {
        question: 'Which of the following is the correct way to create a list in Python?',
        options: [
          'list = [1, 2, 3]',
          'list = {1, 2, 3}',
          'list = (1, 2, 3)',
          'list = <1, 2, 3>'
        ],
        correctAnswer: 0
      },
      {
        question: 'What is the output of: print(type(5/2))?',
        options: ['<class \'int\'>', '<class \'float\'>', '<class \'str\'>', '<class \'bool\'>'],
        correctAnswer: 1
      },
      {
        question: 'Which keyword is used to create a function in Python?',
        options: ['function', 'def', 'create', 'func'],
        correctAnswer: 1
      },
      {
        question: 'What is the correct way to handle exceptions in Python?',
        options: ['try/catch', 'try/except', 'catch/throw', 'handle/error'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is NOT a valid Python data type?',
        options: ['int', 'float', 'char', 'bool'],
        correctAnswer: 2
      }
    ]
  },
  'math-algebra': {
    id: 'math-algebra',
    title: 'Algebra Quiz',
    description: 'Test your algebraic problem-solving skills',
    questions: [
      {
        question: 'Solve for x: 3x + 7 = 22',
        options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'],
        correctAnswer: 1
      },
      {
        question: 'What is the coefficient of x in the expression: 5x + 3y - 2?',
        options: ['3', '5', '-2', '1'],
        correctAnswer: 1
      },
      {
        question: 'Expand: (x + 3)(x + 2)',
        options: [
          'x² + 5x + 6',
          'x² + 6x + 5',
          'x² + 5x + 5',
          'x² + 6x + 6'
        ],
        correctAnswer: 0
      },
      {
        question: 'If 2x - 5 = 13, what is the value of x?',
        options: ['8', '9', '4', '18'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is a linear equation?',
        options: ['y = x²', 'y = 2x + 3', 'y = x³', 'y = 1/x'],
        correctAnswer: 1
      }
    ]
  },
  'geometry-basics': {
    id: 'geometry-basics',
    title: 'Geometry Fundamentals Quiz',
    description: 'Test your knowledge of geometric shapes and properties',
    questions: [
      {
        question: 'What is the sum of interior angles in a triangle?',
        options: ['90°', '180°', '270°', '360°'],
        correctAnswer: 1
      },
      {
        question: 'The area of a circle with radius 5 is:',
        options: ['10π', '25π', '5π', '15π'],
        correctAnswer: 1
      },
      {
        question: 'Which of the following is NOT a quadrilateral?',
        options: ['Square', 'Rectangle', 'Triangle', 'Rhombus'],
        correctAnswer: 2
      },
      {
        question: 'Two angles are complementary if their sum equals:',
        options: ['180°', '90°', '270°', '360°'],
        correctAnswer: 1
      },
      {
        question: 'The perimeter of a rectangle with length 8 and width 6 is:',
        options: ['14', '28', '48', '24'],
        correctAnswer: 1
      }
    ]
  },
  'statistics-probability': {
    id: 'statistics-probability',
    title: 'Statistics & Probability Quiz',
    description: 'Test your understanding of statistical concepts and probability',
    questions: [
      {
        question: 'What is the median of the data set: 3, 7, 8, 12, 15?',
        options: ['7', '8', '9', '12'],
        correctAnswer: 1
      },
      {
        question: 'If you roll a standard die, what is the probability of getting an even number?',
        options: ['1/6', '1/3', '1/2', '2/3'],
        correctAnswer: 2
      },
      {
        question: 'Which measure of central tendency is most affected by outliers?',
        options: ['Mean', 'Median', 'Mode', 'Range'],
        correctAnswer: 0
      },
      {
        question: 'In a normal distribution, approximately what percentage of data falls within one standard deviation of the mean?',
        options: ['50%', '68%', '95%', '99%'],
        correctAnswer: 1
      },
      {
        question: 'What type of graph is best for showing the relationship between two continuous variables?',
        options: ['Bar chart', 'Pie chart', 'Histogram', 'Scatter plot'],
        correctAnswer: 3
      }
    ]
  }
};