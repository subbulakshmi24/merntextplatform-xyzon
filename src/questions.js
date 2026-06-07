// 25 MERN Stack MCQ Questions
const questions = [
  // ─── MongoDB ───
  {
    id: 1,
    topic: "MongoDB",
    question: "Which of the following is the correct way to create a new document in MongoDB using Mongoose?",
    options: [
      "Model.insert({ name: 'John' })",
      "Model.create({ name: 'John' })",
      "Model.new({ name: 'John' })",
      "Model.add({ name: 'John' })"
    ],
    answer: 1
  },
  {
    id: 2,
    topic: "MongoDB",
    question: "What does the `$lookup` aggregation stage do in MongoDB?",
    options: [
      "Filters documents based on a condition",
      "Performs a left outer join with another collection",
      "Groups documents by a specified field",
      "Sorts documents in ascending order"
    ],
    answer: 1
  },
  {
    id: 3,
    topic: "MongoDB",
    question: "Which command is used to switch to a specific database in MongoDB shell?",
    options: ["switch db", "use <dbname>", "connect <dbname>", "select <dbname>"],
    answer: 1
  },
  {
    id: 4,
    topic: "MongoDB",
    question: "What is the default port on which MongoDB runs?",
    options: ["3306", "5432", "27017", "8080"],
    answer: 2
  },
  {
    id: 5,
    topic: "MongoDB",
    question: "Which MongoDB method is used to find a single document matching a query?",
    options: ["find()", "findOne()", "getOne()", "fetch()"],
    answer: 1
  },

  // ─── Express.js ───
  {
    id: 6,
    topic: "Express.js",
    question: "What is the correct way to define a route in Express.js?",
    options: [
      "app.route('/path', callback)",
      "app.get('/path', callback)",
      "express.get('/path', callback)",
      "route.get('/path', callback)"
    ],
    answer: 1
  },
  {
    id: 7,
    topic: "Express.js",
    question: "Which middleware is used to parse incoming JSON request bodies in Express?",
    options: [
      "express.text()",
      "express.urlencoded()",
      "express.json()",
      "body.json()"
    ],
    answer: 2
  },
  {
    id: 8,
    topic: "Express.js",
    question: "What does `res.status(404).json({ message: 'Not Found' })` do?",
    options: [
      "Sends a 200 response with a 404 body",
      "Throws an error with code 404",
      "Sets response status to 404 and sends a JSON body",
      "Redirects to a 404 page"
    ],
    answer: 2
  },
  {
    id: 9,
    topic: "Express.js",
    question: "How do you access route parameters in Express? (e.g., /users/:id)",
    options: [
      "req.query.id",
      "req.body.id",
      "req.params.id",
      "req.headers.id"
    ],
    answer: 2
  },
  {
    id: 10,
    topic: "Express.js",
    question: "What is the role of the `next` function in Express middleware?",
    options: [
      "It ends the request-response cycle",
      "It passes control to the next matching route or middleware",
      "It fetches the next request from the queue",
      "It restarts the server"
    ],
    answer: 1
  },

  // ─── React.js ───
  {
    id: 11,
    topic: "React.js",
    question: "What hook is used to manage local component state in React?",
    options: ["useEffect", "useRef", "useState", "useContext"],
    answer: 2
  },
  {
    id: 12,
    topic: "React.js",
    question: "What is the Virtual DOM in React?",
    options: [
      "A copy of the actual DOM stored on a server",
      "A lightweight in-memory representation of the real DOM",
      "An HTML file stored in memory",
      "A browser extension for React developers"
    ],
    answer: 1
  },
  {
    id: 13,
    topic: "React.js",
    question: "Which lifecycle method (or hook) runs after every render in a functional component?",
    options: [
      "useState",
      "useEffect (with no dependency array)",
      "useRef",
      "useMemo"
    ],
    answer: 1
  },
  {
    id: 14,
    topic: "React.js",
    question: "What does the `key` prop do when rendering a list in React?",
    options: [
      "Applies CSS styles to list items",
      "Helps React identify which items have changed, added, or removed",
      "Sets the tab index for accessibility",
      "Binds event listeners to each item"
    ],
    answer: 1
  },
  {
    id: 15,
    topic: "React.js",
    question: "What is JSX in React?",
    options: [
      "A JavaScript library for HTTP requests",
      "A syntax extension for JavaScript that looks like HTML",
      "A CSS preprocessor",
      "A testing framework for React components"
    ],
    answer: 1
  },
  {
    id: 16,
    topic: "React.js",
    question: "How do you pass data from a parent component to a child component in React?",
    options: [
      "Using state",
      "Using props",
      "Using context only",
      "Using refs"
    ],
    answer: 1
  },
  {
    id: 17,
    topic: "React.js",
    question: "Which hook should you use to avoid re-creating a function on every render?",
    options: ["useEffect", "useState", "useCallback", "useReducer"],
    answer: 2
  },

  // ─── Node.js ───
  {
    id: 18,
    topic: "Node.js",
    question: "What is Node.js primarily used for?",
    options: [
      "Client-side scripting in browsers",
      "Server-side JavaScript execution",
      "Database management",
      "Styling web pages"
    ],
    answer: 1
  },
  {
    id: 19,
    topic: "Node.js",
    question: "Which module in Node.js is used to create an HTTP server?",
    options: ["fs", "path", "http", "net"],
    answer: 2
  },
  {
    id: 20,
    topic: "Node.js",
    question: "What is the event loop in Node.js?",
    options: [
      "A loop that repeatedly checks for DOM events",
      "A mechanism that allows Node.js to perform non-blocking I/O operations",
      "A for-loop that iterates over all active connections",
      "A library for handling animations"
    ],
    answer: 1
  },
  {
    id: 21,
    topic: "Node.js",
    question: "What does `npm init` do?",
    options: [
      "Installs all dependencies listed in package.json",
      "Creates a new package.json file for the project",
      "Initializes a new Git repository",
      "Starts the Node.js server"
    ],
    answer: 1
  },
  {
    id: 22,
    topic: "Node.js",
    question: "Which of the following is true about `require()` in Node.js?",
    options: [
      "It is an async function",
      "It is used to import modules synchronously",
      "It is a browser-native function",
      "It only works with JSON files"
    ],
    answer: 1
  },
  {
    id: 23,
    topic: "Node.js",
    question: "What is `process.env` in Node.js?",
    options: [
      "An object containing the current process memory stats",
      "An object containing the user's environment variables",
      "A function to set global constants",
      "A built-in event emitter"
    ],
    answer: 1
  },
  {
    id: 24,
    topic: "MongoDB",
    question: "What does Mongoose's `Schema` define?",
    options: [
      "The database connection string",
      "The structure and data types of documents in a collection",
      "The query optimization plan",
      "The replication strategy"
    ],
    answer: 1
  },
  {
    id: 25,
    topic: "React.js",
    question: "What is the correct way to conditionally render a component in React?",
    options: [
      "Using if-else inside JSX directly",
      "Using ternary operator or && logical operator in JSX",
      "Using switch-case inside return()",
      "Using template literals"
    ],
    answer: 1
  }
];

export default questions;
