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
  // Semester 2
  { code: '2618101', name: 'Programming with C', sem: 2 },
  { code: '2618102', name: 'Web Technology', sem: 2 },
  { code: '2600103B', name: 'Applied Chemistry -B', sem: 2 },
  { code: '2600104', name: 'Communication Skills (English)', sem: 2 },
  { code: '2600105B', name: 'Applied Mathematics -B', sem: 2 },
  { code: '2600107', name: 'Professional Ethics', sem: 2 },
  { code: '2600108', name: 'Essence of Indian Knowledge System', sem: 2 },
  // Semester 4
  { code: '2418401', name: 'Java Programming', sem: 4 },
  { code: '2418402', name: 'Theory of Computation', sem: 4 },
  { code: '2418403', name: 'Database Management System', sem: 4 },
  { code: '2418404', name: 'Computer Organization and Architecture', sem: 4 },
  { code: '2418405', name: 'Computer Troubleshooting and Maintenance', sem: 4 },
  { code: '2400006', name: 'Environmental Education & Sustainable Dev', sem: 4 },
  { code: '2400408', name: 'Employability Skills Development', sem: 4 },
  { code: '2400110', name: 'Community / Society Development', sem: 4 },
  // Semester 6
  { code: '2418601', name: 'Cloud Computing', sem: 6 },
  { code: '2418602', name: 'Computer Network with Linux & Windows', sem: 6 },
  { code: '2418603', name: 'Programme Electives', sem: 6 },
  { code: '2400604', name: 'Open Electives / COE', sem: 6 },
  { code: '2418605', name: 'Major Project', sem: 6 },
];
