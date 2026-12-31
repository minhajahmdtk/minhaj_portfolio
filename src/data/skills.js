const skill = (name, icon) => ({ name, icon });

export const skills = {
  html: skill("HTML5", "devicon-html5-plain"),
  css: skill("CSS3", "devicon-css3-plain"),
  javascript: skill("JavaScript (ES6+)", "devicon-javascript-plain"),
  python: skill("Python", "devicon-python-plain"),
  c: skill("C", "devicon-c-plain"),
  java: skill("Java", "devicon-java-plain"),
  django: skill("Django", "devicon-django-plain"),
  postman: skill("Postman", "devicon-postman-plain"),
  bootstrap: skill("Bootstrap", "devicon-bootstrap-plain"),
  mysql: skill("MySQL", "devicon-mysql-plain"),
  sqlite: skill("SQLite", "devicon-sqlite-plain"),
  git: skill("Git", "devicon-git-plain"),
  github: skill("GitHub", "devicon-github-original"),
  php: skill("PHP", "devicon-php-plain"),
  tailwind: skill("Tailwind CSS", "devicon-tailwindcss-plain"),
  node: skill("Node.js", "devicon-nodejs-plain"),
  mongodb: skill("MongoDB", "devicon-mongodb-plain"),
  react: skill("React.js", "devicon-react-original"),
  express: skill("Express.js", "devicon-express-original"),
  sql: skill("SQL"),
  shadcn: skill("shadcn/ui"),
  rest: skill("RESTful APIs"),
  pytorch: skill("PyTorch"),
  tensorflow: skill("TensorFlow"),
  keras: skill("Keras"),
  yolo: skill("YOLOv8"),
  opencv: skill("OpenCV"),
  aws: skill("AWS EC2"),
  docker: skill("Docker"),
  jenkins: skill("Jenkins"),
  jira: skill("Jira"),
  figma: skill("Figma"),
  oop: skill("Object-Oriented Programming"),
  dsa: skill("Data Structures and Algorithms"),
  dbms: skill("Database Management Systems"),
  os: skill("Operating Systems"),
  networks: skill("Computer Networks"),
  rbac: skill("Role-Based Access Control"),
  agile: skill("Agile Development"),
  testing: skill("Unit and Integration Testing"),
};

export const technologySkills = Object.entries(skills)
  .filter(([, { icon }]) => icon)
  .map(([id, skill]) => ({ id, ...skill, image: `/assets/technologies/${id}.svg` }));

export const skillCategories = [
  { title: "Programming Languages", context: "Development & coursework", items: ["javascript", "python", "sql", "java", "c", "php"] },
  { title: "Frontend Development", context: "Core development", items: ["react", "html", "css", "tailwind", "bootstrap", "shadcn"] },
  { title: "Backend Development", context: "Core development", items: ["node", "express", "django", "rest"] },
  { title: "Databases", context: "Core development", items: ["mongodb", "mysql", "sqlite"] },
  { title: "AI & Computer Vision", context: "Auto-Vision project technologies", items: ["pytorch", "tensorflow", "keras", "yolo", "opencv"] },
  { title: "Cloud & DevOps", context: "Foundational knowledge", items: ["aws", "docker", "jenkins"] },
  { title: "Development Tools", context: "Development workflow", items: ["git", "github", "postman", "jira", "figma"] },
  { title: "Software Engineering Concepts", context: "Coursework & development practices", items: ["oop", "dsa", "dbms", "os", "networks", "rbac", "agile", "testing"] },
];
