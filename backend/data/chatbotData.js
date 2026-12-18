const quickActions = [
    {
        id: "recommend-by-skills",
        label: "Recommend by Skills",
        prompt: "Recommend jobs based on my skills"
    },
    {
        id: "available-internships",
        label: "Available Internships",
        prompt: "Show available internships"
    },
    {
        id: "available-jobs",
        label: "Available Jobs",
        prompt: "Show available jobs"
    },
    {
        id: "aptitude-practice",
        label: "Aptitude Practice",
        prompt: "Aptitude Practice"
    },
    {
        id: "interview-questions",
        label: "Interview Prep",
        prompt: "Show interview questions"
    },
    {
        id: "resume-tips",
        label: "Resume Tips",
        prompt: "Resume Tips"
    }
];

const skillRoleMappings = [
    {
        skills: ["Angular", "Node.js", "Express.js", "MongoDB"],
        jobRole: "Full Stack Developer",
        internshipRole: "Full Stack Developer Intern",
        summary: "This mix covers both frontend and backend web development."
    },
    {
        skills: ["Angular", "TypeScript", "HTML", "CSS"],
        jobRole: "Frontend Developer",
        internshipRole: "Frontend Developer Intern",
        summary: "These skills match UI development and component-based interfaces."
    },
    {
        skills: ["Java", "Spring Boot", "SQL"],
        jobRole: "Java Backend Developer",
        internshipRole: "Java Developer Intern",
        summary: "This stack is a strong fit for backend APIs and enterprise applications."
    },
    {
        skills: ["Python", "Django", "Flask", "SQL"],
        jobRole: "Python Developer",
        internshipRole: "Python Developer Intern",
        summary: "These skills align well with backend development and automation work."
    },
    {
        skills: ["JavaScript", "React", "Node.js"],
        jobRole: "MERN Stack Developer",
        internshipRole: "MERN Stack Intern",
        summary: "You already match a common JavaScript full stack path."
    },
    {
        skills: ["HTML", "CSS", "JavaScript"],
        jobRole: "Web Developer",
        internshipRole: "Web Development Intern",
        summary: "This is a good base for responsive website and landing page work."
    },
    {
        skills: ["SQL", "Excel", "Power BI"],
        jobRole: "Data Analyst",
        internshipRole: "Data Analyst Intern",
        summary: "These skills fit reporting, dashboards, and data interpretation roles."
    },
    {
        skills: ["C++", "DSA"],
        jobRole: "Software Engineer",
        internshipRole: "Software Engineering Intern",
        summary: "Strong problem solving skills are useful for coding rounds and core development."
    }
];

const interviewQuestionSets = {
    mern: [
        {
            question: "What does MERN stand for?",
            answer: "MERN stands for MongoDB, Express.js, React, and Node.js."
        },
        {
            question: "Why is React used in the MERN stack?",
            answer: "React is used to build reusable UI components and handle dynamic frontend rendering."
        },
        {
            question: "What is the role of Express.js and Node.js in MERN?",
            answer: "Node.js runs the server, and Express.js helps build APIs and backend routes on top of Node."
        },
        {
            question: "What is state in React?",
            answer: "State stores data that can change over time and automatically updates the UI when it changes."
        },
        {
            question: "What is the difference between props and state in React?",
            answer: "Props are read-only values passed from a parent component, while state is managed inside the component."
        },
        {
            question: "Why is MongoDB commonly used in MERN applications?",
            answer: "MongoDB stores data in flexible JSON-like documents, which fits well with JavaScript-based full-stack development."
        },
        {
            question: "What is middleware in Express.js?",
            answer: "Middleware is a function that runs during the request-response cycle to handle validation, authentication, logging, or similar logic."
        },
        {
            question: "What is a REST API?",
            answer: "A REST API exposes resources through standard HTTP methods like GET, POST, PUT, and DELETE."
        },
        {
            question: "What are React Hooks?",
            answer: "React Hooks are functions like useState and useEffect that let function components manage state and side effects."
        },
        {
            question: "How does JWT-based authentication usually work in a MERN app?",
            answer: "After login, the server creates a token, the client stores it, and protected routes verify that token before giving access."
        },
        {
            question: "Why are Mongoose schemas useful?",
            answer: "Mongoose schemas define document structure, validations, and model behavior for MongoDB collections."
        },
        {
            question: "Why should you validate input on both client and server?",
            answer: "Client validation improves user experience, while server validation protects data integrity and application security."
        },
        {
            question: "How can you deploy a MERN application?",
            answer: "You can deploy the frontend and backend to hosting platforms, connect them to a database, and configure environment variables correctly."
        },
        {
            question: "What is the purpose of package.json in a MERN project?",
            answer: "package.json stores project metadata, scripts, dependencies, and configuration needed to run and build the application."
        },
        {
            question: "How do you handle errors in Express.js?",
            answer: "Use try-catch blocks, pass errors to centralized error-handling middleware, and return clear status codes and messages."
        },
        {
            question: "What is CORS and why is it needed in MERN?",
            answer: "CORS controls cross-origin requests, allowing the React frontend to safely call APIs hosted on a different origin."
        },
        {
            question: "What is the purpose of useEffect in React?",
            answer: "useEffect runs side effects such as API calls, subscriptions, or DOM updates after a component renders."
        },
        {
            question: "How can you improve performance in a React app?",
            answer: "Use memoization, split large components, lazy load routes, avoid unnecessary state updates, and optimize API calls."
        },
        {
            question: "What is the difference between PUT and PATCH in REST APIs?",
            answer: "PUT usually replaces a full resource, while PATCH updates only selected fields of a resource."
        },
        {
            question: "How do you protect routes in a MERN application?",
            answer: "Verify authentication tokens on the backend and conditionally allow page access on the frontend based on login state."
        },
        {
            question: "What are environment variables used for in MERN?",
            answer: "They store configuration like database URLs, API keys, ports, and secrets outside the source code."
        },
        {
            question: "What is the role of controllers in an Express backend?",
            answer: "Controllers keep route logic organized by handling request processing, database calls, and responses."
        },
        {
            question: "How can you connect React with a Node.js backend?",
            answer: "React can call backend API endpoints using fetch or Axios and then display the returned data in components."
        },
        {
            question: "What is JSX in React?",
            answer: "JSX is a syntax extension that lets developers write HTML-like UI code inside JavaScript."
        },
        {
            question: "What is conditional rendering in React?",
            answer: "Conditional rendering displays different UI based on conditions, such as login state or available data."
        },
        {
            question: "What is lifting state up in React?",
            answer: "Lifting state up means moving shared state to a common parent component so multiple child components can use it."
        },
        {
            question: "What is React Router used for?",
            answer: "React Router manages navigation between pages or views in a single-page React application."
        },
        {
            question: "What is a controlled component in React?",
            answer: "A controlled component gets its form value from React state and updates through event handlers."
        },
        {
            question: "What is the virtual DOM?",
            answer: "The virtual DOM is React's lightweight copy of the UI that helps update only the changed parts efficiently."
        },
        {
            question: "What is prop drilling?",
            answer: "Prop drilling means passing data through many component levels even when only deeply nested components need it."
        },
        {
            question: "How can you avoid prop drilling in React?",
            answer: "Use Context API, state management libraries, or better component structure to share data more cleanly."
        },
        {
            question: "What is the Context API in React?",
            answer: "Context API shares data like user info, theme, or language across components without passing props manually."
        },
        {
            question: "What is an Express router?",
            answer: "An Express router groups related routes into separate modules to keep backend code organized."
        },
        {
            question: "How do you connect Express to MongoDB?",
            answer: "Use a MongoDB driver or Mongoose, pass the connection URI, and handle successful or failed connection events."
        },
        {
            question: "What is CRUD in a MERN app?",
            answer: "CRUD means Create, Read, Update, and Delete operations for managing application data."
        },
        {
            question: "How do you hash passwords in a MERN app?",
            answer: "Use a library such as bcrypt to hash passwords before storing them in the database."
        },
        {
            question: "Why should passwords not be stored as plain text?",
            answer: "Plain text passwords expose users if the database is leaked, while hashing makes passwords harder to recover."
        },
        {
            question: "What is Mongoose validation?",
            answer: "Mongoose validation checks document fields against schema rules before saving them to MongoDB."
        },
        {
            question: "What is population in Mongoose?",
            answer: "Population replaces referenced document IDs with actual document data from another collection."
        },
        {
            question: "What is pagination in APIs?",
            answer: "Pagination returns data in smaller pages instead of sending a large dataset at once."
        },
        {
            question: "Why is API status code important?",
            answer: "Status codes tell the client whether a request succeeded, failed, was unauthorized, or caused a server error."
        },
        {
            question: "What is a 404 status code?",
            answer: "A 404 status code means the requested resource or route was not found."
        },
        {
            question: "What is a 500 status code?",
            answer: "A 500 status code means an unexpected server-side error occurred."
        },
        {
            question: "How do you upload files in a MERN app?",
            answer: "Use multipart form data on the frontend and middleware such as multer on the Express backend."
        },
        {
            question: "What is rate limiting in an API?",
            answer: "Rate limiting restricts how many requests a user or IP can make in a time period to protect the server."
        },
        {
            question: "What is logging in backend development?",
            answer: "Logging records useful events, errors, and request details to help debug and monitor the application."
        },
        {
            question: "How do you test a MERN API?",
            answer: "Use tools like Postman or automated tests to send requests and verify status codes, responses, and database changes."
        },
        {
            question: "What is deployment build in React?",
            answer: "A deployment build creates optimized static files that can be served in production."
        },
        {
            question: "What is the difference between development and production mode?",
            answer: "Development mode focuses on debugging, while production mode is optimized for speed, security, and smaller builds."
        },
        {
            question: "How do you debug a MERN application?",
            answer: "Check browser console, network requests, backend logs, database records, and environment configuration step by step."
        }
    ],
    java: [
        {
            question: "What is JVM in Java?",
            answer: "JVM stands for Java Virtual Machine. It runs Java bytecode and makes Java platform independent."
        },
        {
            question: "What is the difference between JDK, JRE, and JVM?",
            answer: "JDK is for development, JRE is for running Java programs, and JVM is the engine that executes bytecode."
        },
        {
            question: "What is method overloading?",
            answer: "Method overloading means using the same method name with different parameter lists in the same class."
        },
        {
            question: "What is method overriding?",
            answer: "Method overriding happens when a child class provides its own implementation of a method already defined in the parent class."
        },
        {
            question: "What is inheritance in Java?",
            answer: "Inheritance allows one class to reuse and extend the properties and behavior of another class."
        },
        {
            question: "What is encapsulation?",
            answer: "Encapsulation means wrapping data and methods together and controlling access using modifiers like private and public."
        },
        {
            question: "What is abstraction?",
            answer: "Abstraction focuses on hiding implementation details and showing only the important functionality."
        },
        {
            question: "What is the difference between ArrayList and LinkedList?",
            answer: "ArrayList is better for fast random access, while LinkedList is better for frequent insertions and deletions in the middle."
        },
        {
            question: "What is exception handling in Java?",
            answer: "Exception handling uses try, catch, finally, throw, and throws to manage runtime errors without crashing the program."
        },
        {
            question: "What is the difference between checked and unchecked exceptions?",
            answer: "Checked exceptions must be handled or declared at compile time, while unchecked exceptions happen at runtime."
        },
        {
            question: "What is multithreading?",
            answer: "Multithreading allows multiple threads to run inside a program so tasks can execute concurrently."
        },
        {
            question: "Why is String immutable in Java?",
            answer: "String immutability improves security, caching, and thread safety because the value cannot be changed after creation."
        },
        {
            question: "What is the difference between == and equals() in Java?",
            answer: "== compares references for objects, while equals() usually compares the actual content or value."
        },
        {
            question: "What is a constructor in Java?",
            answer: "A constructor is a special method used to initialize an object when it is created."
        },
        {
            question: "What is the use of the final keyword in Java?",
            answer: "final can prevent a variable from changing, a method from being overridden, or a class from being extended."
        },
        {
            question: "What is an interface in Java?",
            answer: "An interface defines methods that implementing classes must provide, helping achieve abstraction and loose coupling."
        },
        {
            question: "What is the difference between abstract class and interface?",
            answer: "An abstract class can have state and implemented methods, while an interface mainly defines a contract for behavior."
        },
        {
            question: "What is a Java Collection?",
            answer: "Collections are framework classes and interfaces like List, Set, and Map used to store and manage groups of objects."
        },
        {
            question: "What is the difference between HashMap and HashSet?",
            answer: "HashMap stores key-value pairs, while HashSet stores unique values without keys."
        },
        {
            question: "What is garbage collection in Java?",
            answer: "Garbage collection automatically removes unused objects from memory to free resources."
        },
        {
            question: "What is the static keyword in Java?",
            answer: "static members belong to the class rather than a specific object and can be accessed without creating an instance."
        },
        {
            question: "What is polymorphism in Java?",
            answer: "Polymorphism lets the same method or reference behave differently based on the object or parameters involved."
        },
        {
            question: "What is Spring Boot used for?",
            answer: "Spring Boot is used to build Java applications and REST APIs quickly with auto-configuration and embedded servers."
        },
        {
            question: "What is a class in Java?",
            answer: "A class is a blueprint that defines properties and methods for creating objects."
        },
        {
            question: "What is an object in Java?",
            answer: "An object is an instance of a class with its own data and behavior."
        },
        {
            question: "What are access modifiers in Java?",
            answer: "Access modifiers like public, private, protected, and default control where classes, methods, and variables can be accessed."
        },
        {
            question: "What is the difference between private and protected?",
            answer: "private members are accessible only inside the same class, while protected members are accessible in subclasses and same-package classes."
        },
        {
            question: "What is a package in Java?",
            answer: "A package groups related classes and helps organize code and avoid naming conflicts."
        },
        {
            question: "What is the main method in Java?",
            answer: "The main method is the entry point where Java starts executing a standalone program."
        },
        {
            question: "What is type casting in Java?",
            answer: "Type casting converts a value from one data type to another, either automatically or manually."
        },
        {
            question: "What is autoboxing in Java?",
            answer: "Autoboxing automatically converts primitive values into their wrapper class objects."
        },
        {
            question: "What is unboxing in Java?",
            answer: "Unboxing automatically converts wrapper class objects back into primitive values."
        },
        {
            question: "What is a wrapper class?",
            answer: "Wrapper classes like Integer and Double represent primitive types as objects."
        },
        {
            question: "What is the difference between StringBuilder and StringBuffer?",
            answer: "StringBuilder is faster but not synchronized, while StringBuffer is synchronized and thread-safe."
        },
        {
            question: "What is the use of super keyword?",
            answer: "super refers to the parent class and is used to call parent constructors, methods, or variables."
        },
        {
            question: "What is the use of this keyword?",
            answer: "this refers to the current object and is used to access current class variables, methods, or constructors."
        },
        {
            question: "What is constructor overloading?",
            answer: "Constructor overloading means defining multiple constructors with different parameter lists in the same class."
        },
        {
            question: "Can a constructor be inherited in Java?",
            answer: "No, constructors are not inherited, but a child class can call a parent constructor using super."
        },
        {
            question: "What is a finally block?",
            answer: "A finally block runs after try-catch, usually to close resources, whether an exception occurs or not."
        },
        {
            question: "What is throw in Java?",
            answer: "throw is used to explicitly raise an exception from code."
        },
        {
            question: "What is throws in Java?",
            answer: "throws declares that a method may pass certain exceptions to the caller."
        },
        {
            question: "What is the difference between List and Set?",
            answer: "List allows duplicates and maintains order, while Set stores unique elements."
        },
        {
            question: "What is the difference between HashMap and TreeMap?",
            answer: "HashMap does not maintain sorted order, while TreeMap stores keys in sorted order."
        },
        {
            question: "What is an enum in Java?",
            answer: "An enum defines a fixed set of named constants, such as days, statuses, or roles."
        },
        {
            question: "What is a servlet?",
            answer: "A servlet is a Java class that handles web requests and responses on a server."
        },
        {
            question: "What is JDBC?",
            answer: "JDBC is a Java API used to connect and execute queries with relational databases."
        },
        {
            question: "What is dependency injection in Spring?",
            answer: "Dependency injection provides required objects to a class from outside instead of creating them inside the class."
        },
        {
            question: "What is a Spring Bean?",
            answer: "A Spring Bean is an object managed by the Spring container."
        },
        {
            question: "What is REST controller in Spring Boot?",
            answer: "A REST controller handles HTTP requests and returns data responses, commonly in JSON format."
        },
        {
            question: "What is Maven used for?",
            answer: "Maven manages Java project dependencies, builds, plugins, and project structure."
        }
    ],
    python: [
        {
            question: "What are the main features of Python?",
            answer: "Python is simple, readable, dynamically typed, interpreted, and has many libraries for web, data, automation, and AI work."
        },
        {
            question: "What is the difference between a list and a tuple in Python?",
            answer: "A list is mutable, so its values can change. A tuple is immutable, so its values cannot be changed after creation."
        },
        {
            question: "What are Python dictionaries?",
            answer: "Dictionaries store data as key-value pairs and allow fast lookup using unique keys."
        },
        {
            question: "What is indentation in Python?",
            answer: "Indentation defines code blocks in Python, such as inside if statements, loops, functions, and classes."
        },
        {
            question: "What is the difference between == and is in Python?",
            answer: "== checks whether values are equal, while is checks whether two variables refer to the same object in memory."
        },
        {
            question: "What are Python functions?",
            answer: "Functions are reusable blocks of code created with def. They can take inputs, perform work, and return results."
        },
        {
            question: "What is a lambda function?",
            answer: "A lambda is a small anonymous function used for short operations, often with map, filter, or sorted."
        },
        {
            question: "What is exception handling in Python?",
            answer: "Exception handling uses try, except, else, and finally to manage errors without stopping the whole program."
        },
        {
            question: "What is object-oriented programming in Python?",
            answer: "OOP in Python uses classes and objects to group data and behavior together."
        },
        {
            question: "What is the difference between shallow copy and deep copy?",
            answer: "A shallow copy copies the outer object, while a deep copy also copies nested objects."
        },
        {
            question: "What are modules and packages in Python?",
            answer: "A module is a Python file with reusable code, and a package is a folder of modules with an __init__.py file."
        },
        {
            question: "What is pip?",
            answer: "pip is Python's package manager. It installs and manages external libraries."
        },
        {
            question: "How is Python used in backend development?",
            answer: "Python is used with frameworks like Django and Flask to build APIs, handle databases, and create server-side applications."
        },
        {
            question: "What is a Python virtual environment?",
            answer: "A virtual environment isolates project dependencies so different projects can use different package versions."
        },
        {
            question: "What is list comprehension in Python?",
            answer: "List comprehension is a concise way to create lists from iterables using a single readable expression."
        },
        {
            question: "What are decorators in Python?",
            answer: "Decorators are functions that wrap another function to add behavior without changing its original code."
        },
        {
            question: "What is the difference between append() and extend()?",
            answer: "append() adds one item to a list, while extend() adds all items from another iterable."
        },
        {
            question: "What is self in Python classes?",
            answer: "self refers to the current object instance and is used to access instance variables and methods."
        },
        {
            question: "What is the difference between break and continue?",
            answer: "break exits the loop completely, while continue skips the current iteration and moves to the next one."
        },
        {
            question: "What is Django used for?",
            answer: "Django is a high-level Python web framework used to build secure and scalable web applications quickly."
        },
        {
            question: "What is Flask used for?",
            answer: "Flask is a lightweight Python framework used to build APIs and small to medium web applications."
        },
        {
            question: "What is the purpose of requirements.txt?",
            answer: "requirements.txt lists the Python packages needed to install and run a project."
        },
        {
            question: "How do you handle files in Python?",
            answer: "Use open() with modes like read or write, preferably inside a with block so the file closes automatically."
        },
        {
            question: "What are Python data types?",
            answer: "Common Python data types include int, float, string, boolean, list, tuple, set, and dictionary."
        },
        {
            question: "What is a set in Python?",
            answer: "A set is an unordered collection of unique values."
        },
        {
            question: "What is slicing in Python?",
            answer: "Slicing extracts part of a sequence like a string, list, or tuple using start, stop, and step values."
        },
        {
            question: "What is negative indexing in Python?",
            answer: "Negative indexing accesses elements from the end of a sequence, where -1 means the last element."
        },
        {
            question: "What is the difference between remove(), pop(), and del?",
            answer: "remove() deletes by value, pop() deletes by index and returns the item, and del deletes by index or variable reference."
        },
        {
            question: "What is a generator in Python?",
            answer: "A generator produces values one at a time using yield, which saves memory for large sequences."
        },
        {
            question: "What is yield in Python?",
            answer: "yield returns a value from a generator function and pauses execution until the next value is requested."
        },
        {
            question: "What is the difference between map() and filter()?",
            answer: "map() transforms each item, while filter() keeps only items that match a condition."
        },
        {
            question: "What is __init__ in Python?",
            answer: "__init__ is a constructor method that initializes object data when an object is created."
        },
        {
            question: "What is inheritance in Python?",
            answer: "Inheritance lets a child class reuse and extend the properties and methods of a parent class."
        },
        {
            question: "What is polymorphism in Python?",
            answer: "Polymorphism allows different objects to use the same method name with different behavior."
        },
        {
            question: "What is encapsulation in Python?",
            answer: "Encapsulation groups data and methods in a class and controls access using naming conventions."
        },
        {
            question: "What are magic methods in Python?",
            answer: "Magic methods like __str__ and __len__ define special behavior for objects."
        },
        {
            question: "What is the difference between instance variable and class variable?",
            answer: "An instance variable belongs to one object, while a class variable is shared by all objects of the class."
        },
        {
            question: "What is JSON handling in Python?",
            answer: "Python uses the json module to convert between JSON strings and Python objects."
        },
        {
            question: "What is the use of try-except?",
            answer: "try-except catches and handles errors so the program can continue or fail gracefully."
        },
        {
            question: "What is the difference between read(), readline(), and readlines()?",
            answer: "read() returns the whole file, readline() returns one line, and readlines() returns all lines as a list."
        },
        {
            question: "What is an API in Python backend development?",
            answer: "An API lets clients send requests to the backend and receive data or actions in response."
        },
        {
            question: "What is ORM in Django?",
            answer: "Django ORM lets developers interact with database tables using Python classes instead of raw SQL."
        },
        {
            question: "What is a Django model?",
            answer: "A Django model is a Python class that defines the structure and behavior of a database table."
        },
        {
            question: "What is a Django view?",
            answer: "A Django view handles a request and returns a response, such as HTML or JSON."
        },
        {
            question: "What is a Flask route?",
            answer: "A Flask route maps a URL path to a Python function that handles the request."
        },
        {
            question: "What is Pandas used for?",
            answer: "Pandas is used for data analysis, cleaning, manipulation, and working with tabular data."
        },
        {
            question: "What is NumPy used for?",
            answer: "NumPy supports fast numerical operations and arrays for scientific computing and data work."
        },
        {
            question: "How do you install a Python package?",
            answer: "Use pip install followed by the package name, preferably inside a virtual environment."
        },
        {
            question: "How do you debug Python code?",
            answer: "Use print statements, logging, tracebacks, IDE debuggers, or the built-in pdb debugger."
        },
        {
            question: "What is logging in Python?",
            answer: "Logging records messages, warnings, and errors so developers can monitor and debug programs more effectively."
        }
    ],
    web: [
        {
            question: "What is the difference between HTML, CSS, and JavaScript?",
            answer: "HTML builds structure, CSS handles styling, and JavaScript adds behavior and interaction."
        },
        {
            question: "What is the purpose of REST APIs?",
            answer: "REST APIs allow frontend and backend systems to exchange data using standard HTTP methods."
        },
        {
            question: "Why is responsive design important?",
            answer: "Responsive design helps the same UI work well on mobile, tablet, and desktop screens."
        },
        {
            question: "What is semantic HTML?",
            answer: "Semantic HTML uses meaningful tags like header, nav, main, and footer to improve structure, accessibility, and SEO."
        },
        {
            question: "What is the difference between an id and a class in HTML?",
            answer: "An id should be unique for one element, while a class can be shared by multiple elements."
        },
        {
            question: "What is the CSS box model?",
            answer: "The box model includes content, padding, border, and margin, which together define element size and spacing."
        },
        {
            question: "What is the difference between GET and POST requests?",
            answer: "GET is mainly used to read data, while POST is used to send data to the server for creation or processing."
        },
        {
            question: "What is the DOM?",
            answer: "The DOM is the browser's object-based representation of an HTML page that JavaScript can read and modify."
        },
        {
            question: "What is event bubbling in JavaScript?",
            answer: "Event bubbling means an event starts on the target element and then moves upward through its parent elements."
        },
        {
            question: "What is the difference between localStorage and sessionStorage?",
            answer: "localStorage keeps data until it is removed, while sessionStorage keeps data only for the current browser tab session."
        },
        {
            question: "Why is accessibility important in web development?",
            answer: "Accessibility helps users with different abilities access and use websites more easily and correctly."
        },
        {
            question: "What is CORS?",
            answer: "CORS is a browser security policy that controls when a web page can request resources from another origin."
        },
        {
            question: "When would you use Flexbox instead of Grid?",
            answer: "Flexbox is great for one-dimensional layouts, while Grid is better for two-dimensional row and column layouts."
        },
        {
            question: "What is the difference between var, let, and const?",
            answer: "var is function-scoped, let is block-scoped and reassignable, and const is block-scoped but cannot be reassigned."
        },
        {
            question: "What is an asynchronous function in JavaScript?",
            answer: "An async function handles asynchronous work and usually uses await to wait for promises in a readable way."
        },
        {
            question: "What is a promise in JavaScript?",
            answer: "A promise represents a future result of an asynchronous operation, which can resolve successfully or reject with an error."
        },
        {
            question: "What is the purpose of media queries in CSS?",
            answer: "Media queries apply different styles based on screen size or device features for responsive layouts."
        },
        {
            question: "What is the difference between inline, block, and inline-block elements?",
            answer: "Inline elements flow with text, block elements take full width, and inline-block elements keep inline flow with block sizing."
        },
        {
            question: "What is form validation?",
            answer: "Form validation checks user input before submission to improve data quality and user experience."
        },
        {
            question: "What is the purpose of npm?",
            answer: "npm manages JavaScript packages, installs dependencies, and runs project scripts."
        },
        {
            question: "What are browser developer tools used for?",
            answer: "Developer tools help inspect HTML, debug JavaScript, test CSS, monitor network requests, and analyze performance."
        },
        {
            question: "What is SEO in web development?",
            answer: "SEO improves how easily search engines can understand and rank a website."
        },
        {
            question: "What is the difference between authentication and authorization?",
            answer: "Authentication verifies who a user is, while authorization decides what that user is allowed to access."
        },
        {
            question: "What is HTML5?",
            answer: "HTML5 is the modern version of HTML with semantic tags, media support, form features, and better web APIs."
        },
        {
            question: "What are meta tags in HTML?",
            answer: "Meta tags provide page information such as character set, viewport settings, description, and SEO metadata."
        },
        {
            question: "What is the viewport meta tag?",
            answer: "The viewport meta tag helps web pages scale correctly on mobile and responsive screens."
        },
        {
            question: "What is CSS specificity?",
            answer: "CSS specificity decides which style rule wins when multiple rules target the same element."
        },
        {
            question: "What is the difference between relative, absolute, fixed, and sticky positioning?",
            answer: "Relative moves from normal position, absolute positions within an ancestor, fixed stays on screen, and sticky switches based on scroll."
        },
        {
            question: "What is z-index in CSS?",
            answer: "z-index controls the stacking order of positioned elements on the page."
        },
        {
            question: "What are pseudo-classes in CSS?",
            answer: "Pseudo-classes like :hover, :focus, and :first-child style elements based on state or position."
        },
        {
            question: "What are pseudo-elements in CSS?",
            answer: "Pseudo-elements like ::before and ::after style specific parts of an element or add decorative content."
        },
        {
            question: "What is CSS transition?",
            answer: "A transition smoothly changes a CSS property from one value to another over time."
        },
        {
            question: "What is CSS animation?",
            answer: "CSS animation uses keyframes to create repeated or timed visual changes."
        },
        {
            question: "What is event delegation in JavaScript?",
            answer: "Event delegation attaches one listener to a parent element to handle events from its child elements."
        },
        {
            question: "What is closure in JavaScript?",
            answer: "A closure allows a function to remember variables from its outer scope even after that scope has finished running."
        },
        {
            question: "What is hoisting in JavaScript?",
            answer: "Hoisting is JavaScript's behavior of moving declarations to the top of their scope during compilation."
        },
        {
            question: "What is the difference between null and undefined?",
            answer: "undefined means a value has not been assigned, while null is an intentional empty value."
        },
        {
            question: "What is the spread operator?",
            answer: "The spread operator expands arrays or objects into individual elements or properties."
        },
        {
            question: "What is destructuring in JavaScript?",
            answer: "Destructuring extracts values from arrays or objects into separate variables."
        },
        {
            question: "What is fetch API?",
            answer: "fetch is a browser API used to make HTTP requests and handle responses with promises."
        },
        {
            question: "What is JSON?",
            answer: "JSON is a lightweight data format commonly used to send structured data between frontend and backend."
        },
        {
            question: "What is AJAX?",
            answer: "AJAX allows a web page to request data from a server without reloading the full page."
        },
        {
            question: "What is SPA?",
            answer: "A single-page application loads one main page and updates views dynamically without full page reloads."
        },
        {
            question: "What is a CDN?",
            answer: "A CDN delivers static files from servers near the user to improve loading speed."
        },
        {
            question: "What is web performance optimization?",
            answer: "It means improving loading speed and responsiveness through smaller assets, caching, lazy loading, and efficient code."
        },
        {
            question: "What is lazy loading?",
            answer: "Lazy loading delays loading images, routes, or resources until they are actually needed."
        },
        {
            question: "What is cross-browser compatibility?",
            answer: "Cross-browser compatibility means a website works correctly across different browsers and versions."
        },
        {
            question: "What is progressive enhancement?",
            answer: "Progressive enhancement starts with a working basic experience and adds advanced features for capable browsers."
        },
        {
            question: "What is web security?",
            answer: "Web security protects applications from risks like XSS, CSRF, insecure data handling, and unauthorized access."
        },
        {
            question: "What is XSS?",
            answer: "XSS is a security attack where malicious scripts are injected into web pages viewed by users."
        }
    ],
    hr: [
        {
            question: "Tell me about yourself.",
            answer: "Give a short summary covering your education, core skills, projects, and career goal."
        },
        {
            question: "Why should we hire you?",
            answer: "Connect your strengths, project work, willingness to learn, and fit for the role."
        },
        {
            question: "What are your strengths and weaknesses?",
            answer: "Mention one real strength with an example and one weakness with the steps you are taking to improve it."
        },
        {
            question: "Why do you want this role?",
            answer: "Connect your interests, skills, and long-term goals with the work the role offers."
        },
        {
            question: "Where do you see yourself in five years?",
            answer: "Show that you want to grow in skills, take responsibility, and contribute meaningfully to the company."
        },
        {
            question: "Describe a challenge you faced and how you handled it.",
            answer: "Use a clear example, explain your actions, and end with the result or lesson you learned."
        },
        {
            question: "How do you handle pressure or deadlines?",
            answer: "Explain how you prioritize tasks, stay organized, and communicate early if support is needed."
        },
        {
            question: "Why do you want to work at our company?",
            answer: "Refer to the company's work, values, products, or growth opportunities and connect them to your goals."
        },
        {
            question: "How do you handle feedback?",
            answer: "Show that you listen carefully, avoid being defensive, and use feedback to improve your work."
        },
        {
            question: "Describe a time you worked in a team.",
            answer: "Share how you contributed, communicated with others, and helped the team achieve a result."
        },
        {
            question: "Describe a time you showed leadership.",
            answer: "Leadership can mean taking initiative, helping others, or guiding a task even without a formal title."
        },
        {
            question: "Why are you interested in this internship?",
            answer: "Focus on learning opportunities, practical exposure, and how the internship matches your career direction."
        },
        {
            question: "Do you have any questions for us?",
            answer: "Always ask thoughtful questions about the role, team, learning opportunities, or success expectations."
        },
        {
            question: "What motivates you to do your best work?",
            answer: "Mention learning, solving problems, teamwork, growth, or building useful outcomes, and connect it to the role."
        },
        {
            question: "How do you manage multiple tasks at the same time?",
            answer: "Explain how you prioritize, break tasks into steps, track deadlines, and communicate progress clearly."
        },
        {
            question: "Tell me about a project you are proud of.",
            answer: "Briefly describe the problem, your role, the technologies used, and the result or learning."
        },
        {
            question: "How do you handle conflict in a team?",
            answer: "Show that you listen, stay respectful, focus on the work, and try to reach a practical solution."
        },
        {
            question: "What do you know about our company?",
            answer: "Mention the company's products, services, industry, values, or recent work and connect it to your interest."
        },
        {
            question: "Are you willing to learn new technologies?",
            answer: "Say yes and support it with examples of tools, languages, or frameworks you learned through projects or practice."
        },
        {
            question: "What are your salary expectations?",
            answer: "For freshers, give a flexible answer based on company standards, role responsibilities, and learning opportunity."
        },
        {
            question: "Why is there a gap in your education or experience?",
            answer: "Answer honestly, keep it short, and focus on what you learned or how you stayed productive during that time."
        },
        {
            question: "How do you define success?",
            answer: "Connect success to continuous learning, delivering quality work, helping the team, and growing responsibly."
        },
        {
            question: "What would you do if you made a mistake at work?",
            answer: "Say you would accept responsibility, inform the right person, fix the issue, and learn how to avoid repeating it."
        },
        {
            question: "Why did you choose your field of study?",
            answer: "Connect your interest, strengths, learning journey, and career goals to your chosen field."
        },
        {
            question: "What is your biggest achievement so far?",
            answer: "Choose an academic, project, internship, or personal achievement and explain the effort and result."
        },
        {
            question: "How do you stay updated with industry trends?",
            answer: "Mention reading articles, following tutorials, building projects, attending webinars, or learning from communities."
        },
        {
            question: "What kind of work environment do you prefer?",
            answer: "Give a flexible answer showing you value learning, teamwork, clear communication, and ownership."
        },
        {
            question: "How do you handle repetitive tasks?",
            answer: "Explain that you stay disciplined, look for ways to improve efficiency, and maintain quality."
        },
        {
            question: "Describe yourself in three words.",
            answer: "Choose positive and honest words such as curious, responsible, and adaptable, then support them briefly."
        },
        {
            question: "What makes you different from other candidates?",
            answer: "Highlight your skills, projects, learning attitude, communication, and readiness to contribute."
        },
        {
            question: "How do you accept criticism?",
            answer: "Say you listen carefully, ask clarifying questions, avoid taking it personally, and use it to improve."
        },
        {
            question: "What role do you usually take in a team?",
            answer: "Describe how you contribute, coordinate, solve problems, or support teammates based on the situation."
        },
        {
            question: "Tell me about a time you failed.",
            answer: "Share a real but professional example, explain what went wrong, and focus on what you learned."
        },
        {
            question: "How do you set goals for yourself?",
            answer: "Explain that you set clear targets, break them into steps, track progress, and review outcomes."
        },
        {
            question: "Are you comfortable relocating?",
            answer: "Answer honestly based on your situation and show flexibility if relocation is possible for the right opportunity."
        },
        {
            question: "Are you comfortable working in a team?",
            answer: "Say yes and give an example of collaboration, communication, and shared responsibility."
        },
        {
            question: "Are you comfortable working independently?",
            answer: "Say yes and explain how you plan tasks, ask questions when needed, and take ownership."
        },
        {
            question: "How would your friends describe you?",
            answer: "Use positive qualities that are also professional, such as reliable, helpful, focused, or calm."
        },
        {
            question: "What do you do when you do not know the answer?",
            answer: "Say you admit it honestly, research, ask for guidance, and come back with a proper solution."
        },
        {
            question: "How do you balance quality and speed?",
            answer: "Explain that you understand priorities, avoid unnecessary perfection, and maintain important quality standards."
        },
        {
            question: "What are your hobbies?",
            answer: "Mention genuine hobbies and, if possible, connect them to discipline, creativity, teamwork, or learning."
        },
        {
            question: "What have you learned from your projects?",
            answer: "Discuss technical learning, problem solving, debugging, teamwork, planning, and handling real requirements."
        },
        {
            question: "How do you handle uncertainty?",
            answer: "Say you clarify requirements, break the problem down, research options, and communicate progress."
        },
        {
            question: "What is your preferred way to communicate at work?",
            answer: "Mention clear, respectful communication using meetings, messages, updates, and documentation when needed."
        },
        {
            question: "How do you prioritize urgent work?",
            answer: "Identify impact and deadlines, handle the most important task first, and keep stakeholders informed."
        },
        {
            question: "What are you currently learning?",
            answer: "Name a real skill or topic and explain how it supports your career goal."
        },
        {
            question: "What do you expect from your manager?",
            answer: "Mention clear guidance, feedback, learning opportunities, and trust to take responsibility."
        },
        {
            question: "What can you contribute in your first month?",
            answer: "Say you will learn the system, understand team processes, complete assigned tasks, and contribute with sincerity."
        },
        {
            question: "How do you prepare for an interview?",
            answer: "Explain that you study the company, revise core concepts, review projects, practice answers, and prepare questions."
        },
        {
            question: "Why should we select you for this internship?",
            answer: "Connect your foundation, projects, willingness to learn, reliability, and interest in contributing to the team."
        }
    ]
};

const aptitudeQuestions = [
    {
        id: "aptitude-1",
        question: "What is 15% of 200?",
        options: ["25", "30", "35", "40"],
        correctOptionIndex: 1,
        explanation: "15% of 200 is 0.15 x 200, which equals 30."
    },
    {
        id: "aptitude-2",
        question: "If a train covers 60 km in 1.5 hours, what is its speed?",
        options: ["35 km/h", "40 km/h", "45 km/h", "50 km/h"],
        correctOptionIndex: 1,
        explanation: "Speed is distance divided by time. 60 / 1.5 = 40 km/h."
    },
    {
        id: "aptitude-3",
        question: "Which number should come next in the series 2, 4, 8, 16, ?",
        options: ["18", "24", "32", "36"],
        correctOptionIndex: 2,
        explanation: "Each number is multiplied by 2, so the next number is 32."
    },
    {
        id: "aptitude-4",
        question: "A product costs 500 and is sold at a 10% profit. What is the selling price?",
        options: ["520", "540", "550", "600"],
        correctOptionIndex: 2,
        explanation: "10% of 500 is 50, so the selling price is 550."
    },
    {
        id: "aptitude-5",
        question: "What is the average of 10, 20, 30, 40, and 50?",
        options: ["25", "30", "35", "40"],
        correctOptionIndex: 1,
        explanation: "The sum is 150 and 150 / 5 = 30."
    },
    {
        id: "aptitude-6",
        question: "The ratio of two numbers is 3:5 and their sum is 64. What is the larger number?",
        options: ["24", "30", "32", "40"],
        correctOptionIndex: 3,
        explanation: "The total number of parts is 8, so each part is 64 / 8 = 8. The larger number is 5 x 8 = 40."
    },
    {
        id: "aptitude-7",
        question: "What is the simple interest on 1000 at 5% per year for 2 years?",
        options: ["50", "100", "150", "200"],
        correctOptionIndex: 1,
        explanation: "Simple interest = (1000 x 5 x 2) / 100 = 100."
    },
    {
        id: "aptitude-8",
        question: "If x + 12 = 29, what is the value of x?",
        options: ["15", "16", "17", "18"],
        correctOptionIndex: 2,
        explanation: "Subtract 12 from both sides: x = 29 - 12 = 17."
    },
    {
        id: "aptitude-9",
        question: "If 25% of a number is 45, what is the number?",
        options: ["120", "150", "160", "180"],
        correctOptionIndex: 3,
        explanation: "If 25% is 45, then 100% is 45 x 4 = 180."
    },
    {
        id: "aptitude-10",
        question: "Convert 72 km/h into m/s.",
        options: ["18", "19", "20", "22"],
        correctOptionIndex: 2,
        explanation: "To convert km/h to m/s, multiply by 5/18. So 72 x 5 / 18 = 20 m/s."
    },
    {
        id: "aptitude-11",
        question: "Which number should come next in the series 5, 10, 20, 40, ?",
        options: ["60", "80", "100", "120"],
        correctOptionIndex: 1,
        explanation: "Each number is multiplied by 2, so the next number is 80."
    },
    {
        id: "aptitude-12",
        question: "Out of 240 students, 25% are girls. How many boys are there?",
        options: ["60", "120", "180", "200"],
        correctOptionIndex: 2,
        explanation: "25% of 240 is 60 girls, so boys = 240 - 60 = 180."
    },
    {
        id: "aptitude-13",
        question: "If 20 men complete a piece of work in 15 days, how many days will 10 men take for the same work?",
        options: ["20", "30", "40", "45"],
        correctOptionIndex: 1,
        explanation: "The work in man-days stays constant, so 20 x 15 = 300 man-days. Then 300 / 10 = 30 days."
    },
    {
        id: "aptitude-14",
        question: "What is the probability of getting a 3 when a fair die is rolled once?",
        options: ["1/6", "1/3", "1/2", "1/12"],
        correctOptionIndex: 0,
        explanation: "A die has 6 equally likely outcomes and only one of them is 3, so the probability is 1/6."
    },
    {
        id: "aptitude-15",
        question: "An item is sold for 800 after being bought for 640. What is the profit percentage?",
        options: ["20%", "22.5%", "24%", "25%"],
        correctOptionIndex: 3,
        explanation: "Profit = 800 - 640 = 160. Profit percentage = 160 / 640 x 100 = 25%."
    },
    {
        id: "aptitude-16",
        question: "What is the sum of the first 5 odd numbers?",
        options: ["20", "25", "30", "35"],
        correctOptionIndex: 1,
        explanation: "The first 5 odd numbers are 1, 3, 5, 7, and 9. Their sum is 25."
    },
    {
        id: "aptitude-17",
        question: "If 12 pencils cost 96, what is the cost of 7 pencils?",
        options: ["56", "58", "60", "62"],
        correctOptionIndex: 0,
        explanation: "One pencil costs 96 / 12 = 8. So 7 pencils cost 7 x 8 = 56."
    },
    {
        id: "aptitude-18",
        question: "What is 35% of 480?",
        options: ["148", "158", "168", "178"],
        correctOptionIndex: 2,
        explanation: "35% of 480 is 0.35 x 480 = 168."
    },
    {
        id: "aptitude-19",
        question: "Which number should come next in the series 81, 27, 9, 3, ?",
        options: ["1", "2", "3", "6"],
        correctOptionIndex: 0,
        explanation: "Each number is divided by 3, so the next number is 1."
    },
    {
        id: "aptitude-20",
        question: "The average age of 5 students is 18 years. If one 20-year-old student leaves, what is the new average age of the remaining 4 students?",
        options: ["16.5", "17", "17.5", "18"],
        correctOptionIndex: 2,
        explanation: "The original total age is 5 x 18 = 90. After removing 20, the total is 70. Then 70 / 4 = 17.5."
    },
    {
        id: "aptitude-21",
        question: "If A can do a piece of work in 10 days and B can do the same work in 15 days, how many days will they take together?",
        options: ["5", "6", "7", "8"],
        correctOptionIndex: 1,
        explanation: "Their combined one-day work is 1/10 + 1/15 = 1/6, so they finish the work in 6 days."
    },
    {
        id: "aptitude-22",
        question: "If 2x - 5 = 19, what is the value of x?",
        options: ["10", "12", "14", "16"],
        correctOptionIndex: 1,
        explanation: "Add 5 to both sides to get 2x = 24, then divide by 2 to get x = 12."
    },
    {
        id: "aptitude-23",
        question: "A shop gives a 20% discount on an item priced at 1500. What is the selling price?",
        options: ["1100", "1150", "1180", "1200"],
        correctOptionIndex: 3,
        explanation: "20% of 1500 is 300, so the selling price is 1500 - 300 = 1200."
    },
    {
        id: "aptitude-24",
        question: "The ratio of boys to girls in a class is 7:5. If the total number of students is 60, how many girls are there?",
        options: ["20", "25", "30", "35"],
        correctOptionIndex: 1,
        explanation: "The total number of parts is 12, so each part is 60 / 12 = 5. Girls = 5 x 5 = 25."
    },
    {
        id: "aptitude-25",
        question: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
        options: ["60 degrees", "75 degrees", "90 degrees", "105 degrees"],
        correctOptionIndex: 1,
        explanation: "At 3:30, the minute hand is at 180 degrees and the hour hand is at 105 degrees, so the angle is 75 degrees."
    },
    {
        id: "aptitude-26",
        question: "45 minutes is what fraction of 1.5 hours?",
        options: ["1/3", "2/5", "1/2", "3/4"],
        correctOptionIndex: 2,
        explanation: "1.5 hours = 90 minutes, and 45 / 90 = 1/2."
    },
    {
        id: "aptitude-27",
        question: "What is the average of the first 6 natural numbers?",
        options: ["3", "3.5", "4", "4.5"],
        correctOptionIndex: 1,
        explanation: "The numbers are 1, 2, 3, 4, 5, and 6. Their sum is 21 and 21 / 6 = 3.5."
    },
    {
        id: "aptitude-28",
        question: "The product of two numbers is 96. If one number is 12, what is the other number?",
        options: ["8", "10", "12", "14"],
        correctOptionIndex: 0,
        explanation: "96 / 12 = 8."
    },
    {
        id: "aptitude-29",
        question: "If GST is 8% on an item costing 2500, what is the final price?",
        options: ["2600", "2650", "2700", "2750"],
        correctOptionIndex: 2,
        explanation: "8% of 2500 is 200, so the final price is 2500 + 200 = 2700."
    },
    {
        id: "aptitude-30",
        question: "Which number should come next in the series 1, 4, 9, 16, 25, ?",
        options: ["30", "32", "34", "36"],
        correctOptionIndex: 3,
        explanation: "These are square numbers: 1 squared, 2 squared, 3 squared, 4 squared, 5 squared. The next is 6 squared = 36."
    },
    {
        id: "aptitude-31",
        question: "A car travels 150 km at a speed of 50 km/h. How much time does it take?",
        options: ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
        correctOptionIndex: 2,
        explanation: "Time = distance / speed = 150 / 50 = 3 hours."
    },
    {
        id: "aptitude-32",
        question: "In a milk and water mixture, the ratio is 4:1. If the total mixture is 15 liters, how much water is there?",
        options: ["2 liters", "3 liters", "4 liters", "5 liters"],
        correctOptionIndex: 1,
        explanation: "The total number of parts is 5, so each part is 15 / 5 = 3 liters. Water is 1 part, so it is 3 liters."
    },
    {
        id: "aptitude-33",
        question: "An article with cost price 900 is sold at a 10% loss. What is the selling price?",
        options: ["800", "805", "810", "820"],
        correctOptionIndex: 2,
        explanation: "10% of 900 is 90, so the selling price is 900 - 90 = 810."
    },
    {
        id: "aptitude-34",
        question: "A square has a perimeter of 44 cm. What is its area?",
        options: ["100 sq cm", "110 sq cm", "115 sq cm", "121 sq cm"],
        correctOptionIndex: 3,
        explanation: "Each side is 44 / 4 = 11 cm. Area = 11 x 11 = 121 sq cm."
    },
    {
        id: "aptitude-35",
        question: "What is the probability of getting heads when a fair coin is tossed once?",
        options: ["1/4", "1/2", "1/3", "1"],
        correctOptionIndex: 1,
        explanation: "There are two equally likely outcomes and one of them is heads, so the probability is 1/2."
    },
    {
        id: "aptitude-36",
        question: "The average marks of a student in 5 subjects is 68. What is the total number of marks?",
        options: ["340", "350", "360", "370"],
        correctOptionIndex: 0,
        explanation: "Total marks = average x number of subjects = 68 x 5 = 340."
    },
    {
        id: "aptitude-37",
        question: "Three consecutive numbers add up to 72. What is the middle number?",
        options: ["22", "23", "24", "25"],
        correctOptionIndex: 2,
        explanation: "For three consecutive numbers, the middle number is the average. 72 / 3 = 24."
    },
    {
        id: "aptitude-38",
        question: "A pipe fills a tank in 4 hours. How much of the tank is filled in 2 hours?",
        options: ["25%", "50%", "60%", "75%"],
        correctOptionIndex: 1,
        explanation: "If the full tank takes 4 hours, then in 2 hours it fills half the tank, which is 50%."
    },
    {
        id: "aptitude-39",
        question: "18 is what percent of 72?",
        options: ["25%", "20%", "15%", "30%"],
        correctOptionIndex: 0,
        explanation: "18 / 72 = 1/4, and 1/4 = 25%."
    },
    {
        id: "aptitude-40",
        question: "Which number should come next in the series 100, 95, 90, 85, ?",
        options: ["75", "78", "80", "82"],
        correctOptionIndex: 2,
        explanation: "Each number decreases by 5, so the next number is 80."
    },
    {
        id: "aptitude-41",
        question: "If 5 workers make 5 chairs in 5 days, how many chairs can 10 workers make in 10 days at the same rate?",
        options: ["10", "15", "20", "25"],
        correctOptionIndex: 2,
        explanation: "5 workers in 5 days make 5 chairs, so each worker-day makes 1/5 chair. Then 10 x 10 x 1/5 = 20 chairs."
    },
    {
        id: "aptitude-42",
        question: "What is the simple interest on 2000 at 8% per year for 3 years?",
        options: ["420", "440", "460", "480"],
        correctOptionIndex: 3,
        explanation: "Simple interest = (2000 x 8 x 3) / 100 = 480."
    },
    {
        id: "aptitude-43",
        question: "If 3 notebooks cost 75, what is the cost of 8 notebooks?",
        options: ["180", "200", "225", "240"],
        correctOptionIndex: 1,
        explanation: "One notebook costs 75 / 3 = 25, so 8 notebooks cost 8 x 25 = 200."
    },
    {
        id: "aptitude-44",
        question: "What is the cube of 4?",
        options: ["16", "32", "64", "128"],
        correctOptionIndex: 2,
        explanation: "4 cubed means 4 x 4 x 4 = 64."
    },
    {
        id: "aptitude-45",
        question: "Which number should come next in the series 3, 6, 11, 18, 27, ?",
        options: ["36", "38", "40", "42"],
        correctOptionIndex: 1,
        explanation: "The differences are 3, 5, 7, and 9. The next difference is 11, so 27 + 11 = 38."
    },
    {
        id: "aptitude-46",
        question: "If 40 liters of petrol cost 5200, what is the price per liter?",
        options: ["130", "135", "140", "145"],
        correctOptionIndex: 0,
        explanation: "Price per liter = 5200 / 40 = 130."
    },
    {
        id: "aptitude-47",
        question: "If 2/5 of a number is 50, what is the number?",
        options: ["100", "110", "120", "125"],
        correctOptionIndex: 3,
        explanation: "If 2 parts are 50, then 1 part is 25 and 5 parts are 125."
    },
    {
        id: "aptitude-48",
        question: "In an election, a candidate receives 65% of 2000 votes. How many votes did the candidate receive?",
        options: ["1300", "1350", "1400", "1450"],
        correctOptionIndex: 0,
        explanation: "65% of 2000 is 0.65 x 2000 = 1300."
    },
    {
        id: "aptitude-49",
        question: "A rectangle has length 12 cm and breadth 8 cm. What is its area?",
        options: ["80 sq cm", "88 sq cm", "96 sq cm", "104 sq cm"],
        correctOptionIndex: 2,
        explanation: "Area of a rectangle = length x breadth = 12 x 8 = 96 sq cm."
    },
    {
        id: "aptitude-50",
        question: "A vehicle travels 60 km in one hour and 40 km in the next hour. What is its average speed for the whole journey?",
        options: ["45 km/h", "50 km/h", "55 km/h", "60 km/h"],
        correctOptionIndex: 1,
        explanation: "Total distance = 100 km and total time = 2 hours, so average speed = 100 / 2 = 50 km/h."
    },
    {
        id: "aptitude-51",
        question: "The sum of two numbers is 54 and their difference is 18. What is the larger number?",
        options: ["27", "30", "36", "42"],
        correctOptionIndex: 2,
        explanation: "If the numbers are a and b, then a + b = 54 and a - b = 18. Adding gives 2a = 72, so a = 36."
    },
    {
        id: "aptitude-52",
        question: "A bag contains 5 red balls and 3 blue balls. What is the probability of drawing a red ball?",
        options: ["1/2", "3/8", "5/6", "5/8"],
        correctOptionIndex: 3,
        explanation: "There are 8 balls in total and 5 are red, so the probability is 5/8."
    }
];

const resumeGeneralTips = [
    "Keep your resume to one page for fresher and internship applications.",
    "Add a short career objective or summary at the top.",
    "List technical skills clearly in a separate section.",
    "Include 2 to 3 strong projects with tools, features, and your role.",
    "Use clean formatting with consistent headings, spacing, and bullet points."
];

const skillGuides = [
    {
        key: "coding",
        keywords: ["coding", "programming", "logic", "dsa", "improve coding"],
        title: "How to improve coding",
        platforms: ["LeetCode", "HackerRank", "GeeksforGeeks"],
        strategies: [
            "Practice 2 or 3 DSA problems daily and review different approaches.",
            "Revise arrays, strings, sorting, recursion, and basic dynamic programming.",
            "Build small projects so you use coding in real situations."
        ],
        projectIdeas: ["To-do app", "Quiz app", "Job portal dashboard"]
    },
    {
        key: "angular",
        keywords: ["angular", "typescript", "frontend"],
        title: "How to improve Angular skills",
        platforms: ["Angular documentation", "freeCodeCamp", "YouTube practice tutorials"],
        strategies: [
            "Build reusable components and practice services, routing, and forms.",
            "Create a small dashboard using API calls and search filters.",
            "Learn TypeScript basics deeply because Angular depends on it."
        ],
        projectIdeas: ["Admin dashboard", "Student portal", "Inventory manager"]
    },
    {
        key: "java",
        keywords: ["java", "spring", "backend"],
        title: "How to improve Java skills",
        platforms: ["GeeksforGeeks", "JavaTPoint", "Spring guides"],
        strategies: [
            "Strengthen OOP, collections, exception handling, and multithreading basics.",
            "Practice Java coding questions and simple API development with Spring Boot.",
            "Build CRUD projects using Java, Spring Boot, and SQL."
        ],
        projectIdeas: ["Employee management system", "Library system", "Course API"]
    },
    {
        key: "python",
        keywords: ["python", "django", "flask"],
        title: "How to improve Python skills",
        platforms: ["Python documentation", "HackerRank", "freeCodeCamp"],
        strategies: [
            "Practice problem solving with functions, dictionaries, and file handling.",
            "Build backend projects using Flask or Django.",
            "Learn APIs, database basics, and automation scripts."
        ],
        projectIdeas: ["Expense tracker", "Blog API", "Automation bot"]
    }
];

const faqAnswers = [
    {
        keywords: ["how to apply", "apply for jobs", "apply job", "apply internship"],
        answer: "To apply, log in as a student, open a job or internship, review the details, and click Apply."
    },
    {
        keywords: ["where to upload resume", "upload resume", "resume upload"],
        answer: "Open the student dashboard or profile section and use the resume upload field before applying."
    },
    {
        keywords: ["how to navigate", "navigation", "where can i find jobs", "find internships"],
        answer: "Use the main menu for Home and Login. After login, students can open jobs, internships, profile, and application sections from the dashboard."
    },
    {
        keywords: ["faq", "help", "support", "what can you do"],
        answer: "I can help with job recommendations, aptitude practice, interview questions, resume tips, skill guidance, and portal navigation."
    }
];

module.exports = {
    aptitudeQuestions,
    faqAnswers,
    interviewQuestionSets,
    quickActions,
    resumeGeneralTips,
    skillGuides,
    skillRoleMappings
};
