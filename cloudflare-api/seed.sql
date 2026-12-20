-- Resets the database to the original demo data
DELETE FROM tasks;
DELETE FROM courses;
DELETE FROM profile;

INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('1', 'React.js', 'CS301', 'Dr. Ahmed', 'Frontend Development Course', NULL);
INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('2', 'Database', 'CS302', 'Dr. Sara', 'Database Management Course', NULL);
INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('3', 'Human-Computer Interaction', 'HCI201', 'Dr. Sarah Mitchell', 'Explore how people interact with technology, from research to thoughtful interfaces.', '/images/hci.png');
INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('4', 'Database Systems', 'CS204', 'Dr. Ahmed Hassan', 'Learn relational design, SQL, and how data is stored and queried.', '/images/database.png');
INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('5', 'Web Development', 'CS301', 'Dr. Laila Farouk', 'Build modern, responsive web apps with HTML, CSS, JavaScript, and React.', '/images/web.png');
INSERT INTO courses (id, name, code, instructor, description, image) VALUES ('6', 'Data Structures & Algorithms', 'CS210', 'Dr. Omar Hassan', 'Solve problems through efficient structures and algorithmic thinking.', '/images/dataStructure.png');
INSERT INTO tasks (id, title, description, courseId, dueDate, priority, status, updatedAt) VALUES ('1', 'Build Navbar', 'Create a responsive navigation bar', '1', '2026-12-20', 'High', 'To Do', '2026-12-12T10:00:00');
INSERT INTO tasks (id, title, description, courseId, dueDate, priority, status, updatedAt) VALUES ('2', 'Database Assignment', 'Complete database assignment', '2', '2026-12-25', 'Medium', 'Completed', '2026-12-13T22:35:33.949Z');
INSERT INTO profile (id, name, email, university, theme) VALUES (1, 'Aya Ahmed', 'lma@example.com', 'Menoufia University', 'dark');
