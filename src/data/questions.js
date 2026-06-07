// 25 MERN Stack MCQ Questions
const questions = [
  // ─── MongoDB ───────────────────────────────────────────────────
  {
    id: 1,
    topic: "MongoDB",
    question: "Which command is used to create or switch to a database in MongoDB?",
    options: ["CREATE DATABASE db", "USE db", "use db", "SWITCH db"],
    answer: 2,
  },
  {
    id: 2,
    topic: "MongoDB",
    question: "What does the MongoDB method `find()` return by default?",
    options: ["A single document", "A cursor to all matching documents", "An array of documents", "A promise"],
    answer: 1,
  },
  {
    id: 3,
    topic: "MongoDB",
    question: "Which of the following is the correct way to insert a document in MongoDB?",
    options: [
      "db.collection.add({name:'John'})",
      "db.collection.insert({name:'John'})",
      "db.collection.insertOne({name:'John'})",
      "db.collection.push({name:'John'})",
    ],
    answer: 2,
  },
  {
    id: 4,
    topic: "MongoDB",
    question: "What is the default field used as the primary key in a MongoDB document?",
    options: ["id", "_id", "pk", "docId"],
    answer: 1,
  },
  {
    id: 5,
    topic: "MongoDB",
    question: "Which MongoDB operator is used to match documents where the value of a field equals any value in a specified array?",
    options: ["$in", "$eq", "$all", "$elemMatch"],
    answer: 0,
  },
  {
    id: 6,
    topic: "MongoDB",
    question: "What does the `$set` operator do in a MongoDB update operation?",
    options: [
      "Replaces the entire document",
      "Deletes a field from the document",
      "Sets the value of a field, adding it if absent",
      "Increments the field value",
    ],
    answer: 2,
  },

  // ─── Express.js ────────────────────────────────────────────────
  {
    id: 7,
    topic: "Express.js",
    question: "How do you create a basic Express.js application?",
    options: [
      "const app = express.create()",
      "const app = new Express()",
      "const app = express()",
      "const app = require('express').app()",
    ],
    answer: 2,
  },
  {
    id: 8,
    topic: "Express.js",
    question: "Which method in Express is used to define a middleware?",
    options: ["app.route()", "app.use()", "app.set()", "app.get()"],
    answer: 1,
  },
  {
    id: 9,
    topic: "Express.js",
    question: "What does `res.json()` do in Express?",
    options: [
      "Parses incoming JSON body",
      "Sends a JSON response to the client",
      "Converts request to JSON",
      "Logs the JSON to console",
    ],
    answer: 1,
  },
  {
    id: 10,
    topic: "Express.js",
    question: "How do you define a route parameter in Express?",
    options: [
      "app.get('/user/{id}', ...)",
      "app.get('/user/:id', ...)",
      "app.get('/user/[id]', ...)",
      "app.get('/user/$id', ...)",
    ],
    answer: 1,
  },
  {
    id: 11,
    topic: "Express.js",
    question: "Which HTTP method does `app.delete()` handle in Express?",
    options: ["GET", "POST", "DELETE", "PUT"],
    answer: 2,
  },
  {
    id: 12,
    topic: "Express.js",
    question: "What is the purpose of `next()` in Express middleware?",
    options: [
      "Sends the response to the client",
      "Passes control to the next middleware or route handler",
      "Redirects to the next route",
      "Terminates the request",
    ],
    answer: 1,
  },

  // ─── React.js ──────────────────────────────────────────────────
  {
    id: 13,
    topic: "React.js",
    question: "What hook is used to manage local state in a functional React component?",
    options: ["useEffect", "useRef", "useState", "useContext"],
    answer: 2,
  },
  {
    id: 14,
    topic: "React.js",
    question: "What does the `key` prop do in a React list?",
    options: [
      "Applies CSS styling to list items",
      "Helps React identify which items have changed, are added, or removed",
      "Sets the tab index for accessibility",
      "Provides a unique ID for database storage",
    ],
    answer: 1,
  },
  {
    id: 15,
    topic: "React.js",
    question: "Which hook runs a side effect after every render by default?",
    options: ["useState", "useMemo", "useEffect", "useCallback"],
    answer: 2,
  },
  {
    id: 16,
    topic: "React.js",
    question: "In React, what is JSX?",
    options: [
      "A new JavaScript engine",
      "A syntax extension that looks like HTML within JavaScript",
      "A CSS-in-JS library",
      "A React state management tool",
    ],
    answer: 1,
  },
  {
    id: 17,
    topic: "React.js",
    question: "What is the Virtual DOM in React?",
    options: [
      "A server-side representation of the DOM",
      "A lightweight in-memory copy of the actual DOM for diffing",
      "A CSS framework for React",
      "A testing environment for DOM elements",
    ],
    answer: 1,
  },
  {
    id: 18,
    topic: "React.js",
    question: "Which of the following is the correct way to pass data from a parent to a child component in React?",
    options: ["Using state", "Using context only", "Using props", "Using Redux only"],
    answer: 2,
  },
  {
    id: 19,
    topic: "React.js",
    question: "What does `useRef` primarily return?",
    options: [
      "A stateful value that triggers re-renders",
      "A mutable ref object with a `.current` property that doesn't cause re-renders",
      "A function to update state",
      "A context value",
    ],
    answer: 1,
  },

  // ─── Node.js ───────────────────────────────────────────────────
  {
    id: 20,
    topic: "Node.js",
    question: "Node.js is built on which JavaScript engine?",
    options: ["SpiderMonkey", "JavaScriptCore", "V8", "Chakra"],
    answer: 2,
  },
  {
    id: 21,
    topic: "Node.js",
    question: "Which module in Node.js is used to create an HTTP server?",
    options: ["fs", "path", "http", "net"],
    answer: 2,
  },
  {
    id: 22,
    topic: "Node.js",
    question: "What does the `require()` function do in Node.js?",
    options: [
      "Installs a package from npm",
      "Imports a module, JSON, or local file",
      "Declares a variable",
      "Compiles TypeScript",
    ],
    answer: 1,
  },
  {
    id: 23,
    topic: "Node.js",
    question: "What is the Event Loop in Node.js?",
    options: [
      "A for-loop that iterates DOM events",
      "A mechanism that handles asynchronous callbacks in a non-blocking way",
      "A React lifecycle method",
      "A CSS animation loop",
    ],
    answer: 1,
  },
  {
    id: 24,
    topic: "Node.js",
    question: "Which file defines the metadata and dependencies of a Node.js project?",
    options: ["index.js", "server.js", "package.json", "config.json"],
    answer: 2,
  },
  {
    id: 25,
    topic: "Node.js",
    question: "What does `process.env` provide in Node.js?",
    options: [
      "CPU and memory usage",
      "Access to environment variables",
      "A list of running processes",
      "Node.js version info only",
    ],
    answer: 1,
  },
];

export default questions;
