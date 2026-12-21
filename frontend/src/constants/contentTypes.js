// Keep this in sync with backend/src/models/Content.js CONTENT_TYPES
export const CONTENT_TYPES = [
  { key: 'classtest', label: 'Class Test Papers', icon: '📝' },
  { key: 'pyq', label: 'PYQs', icon: '📚' },
  { key: 'important', label: 'Important Questions', icon: '⭐' },
  { key: 'vvi', label: 'VVI Questions', icon: '🔥' },
  { key: 'sample', label: 'Sample Papers', icon: '📄' },
  { key: 'notes', label: 'Notes', icon: '🗒️' },
  { key: 'syllabus', label: 'Syllabus', icon: '📘' },
  { key: 'assignment', label: 'Assignments', icon: '✍️' },
  { key: 'practical', label: 'Practicals', icon: '🧪' },
  { key: 'termwork', label: 'Termwork', icon: '📂' },
  { key: 'hots', label: 'HOTS Questions', icon: '🧠' },
  { key: 'routine', label: 'Class Routine', icon: '📅' },
  { key: 'ytlink', label: 'YouTube Study Links', icon: '▶️' },
];

export const BRANCHES = ['CSE', 'IT'];
export const SEMESTERS = [1, 2, 3, 4, 5, 6];

export const SUBJECT_FOLDERS = [
  // Semester 1
  { code: '2600101', name: 'Basic Engg. Mathematics', sem: 1 },
  { code: '2600102B', name: 'Applied Physics -B', sem: 1 },
  { code: '2620103', name: 'Fundamentals of Electrical & Electronic Engg.', sem: 1 },
  { code: '2600100', name: 'Introduction to Artificial Intelligence', sem: 1 },
  { code: '2620105', name: 'Electrical & Electronics Workshop', sem: 1 },
  { code: '2618107', name: 'ICT Tools', sem: 1 },
  { code: '2600007', name: 'Indian Constitution', sem: 1 },
  { code: '2600009', name: 'Open Educational Resources', sem: 1 },
  // Semester 2
  { code: '2618101', name: 'Programming with C', sem: 2 },
  { code: '2618102', name: 'Web Technology', sem: 2 },
  { code: '2600103B', name: 'Applied Chemistry -B', sem: 2 },
  { code: '2600104', name: 'Communication Skills (English)', sem: 2 },
  { code: '2600105B', name: 'Applied Mathematics -B', sem: 2 },
  { code: '2600107', name: 'Professional Ethics', sem: 2 },
  { code: '2600108', name: 'Essence of Indian Knowledge System', sem: 2 },
  // Semester 3
  { code: '2418301', name: 'Data Structures and Algorithm', sem: 3 },
  { code: '2418302', name: 'Operating System', sem: 3 },
  { code: '2418303', name: 'Discrete Structures', sem: 3 },
  { code: '2418304', name: 'Digital Electronics & Microprocessor', sem: 3 },
  { code: '2418305', name: 'Python Programming', sem: 3 },
  { code: '2418306', name: 'Summer Internship - I', sem: 3 },
  { code: '2400008', name: 'Sports, Yoga and Meditation', sem: 3 },
  { code: '2400111', name: 'Principles of Management', sem: 3 },
  // Semester 4
  { code: '2418401', name: 'Java Programming', sem: 4 },
  { code: '2418402', name: 'Theory of Computation', sem: 4 },
  { code: '2418403', name: 'Database Management System', sem: 4 },
  { code: '2418404', name: 'Computer Organization and Architecture', sem: 4 },
  { code: '2418405', name: 'Computer Troubleshooting and Maintenance', sem: 4 },
  { code: '2400006', name: 'Environmental Education & Sustainable Dev', sem: 4 },
  { code: '2400408', name: 'Employability Skills Development', sem: 4 },
  { code: '2400110', name: 'Community / Society Development', sem: 4 },
  // Semester 5
  { code: '2418501', name: 'Data Communication & Computer Network', sem: 5 },
  { code: '2418502', name: 'Software Engineering', sem: 5 },
  { code: '2418503', name: 'Programme Electives', sem: 5 },
  { code: '2400504', name: 'Open Electives / COE', sem: 5 },
  { code: '2400505', name: 'Entrepreneurship Development & Start-ups', sem: 5 },
  { code: '2418506', name: 'Summer Internship - II', sem: 5 },
  { code: '2418507', name: 'Minor Project', sem: 5 },
  // Semester 6
  { code: '2418601', name: 'Cloud Computing', sem: 6 },
  { code: '2418602', name: 'Computer Network with Linux & Windows', sem: 6 },
  { code: '2418603', name: 'Programme Electives', sem: 6 },
  { code: '2400604', name: 'Open Electives / COE', sem: 6 },
  { code: '2418605', name: 'Major Project', sem: 6 },
];
