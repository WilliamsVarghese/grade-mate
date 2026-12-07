import { DEFAULT_GRADE_SCALE } from './grading.js';

export const INITIAL_SETTINGS = {
  studentProfile: {
    name: '',
    college: '',
    department: '',
    academicYear: '',
    currentSemester: 'Semester 1',
    studentId: '',
    degreeCreditsTarget: 160,
    regulations: '',
    minorTrack: '',
    electiveTrack: '',
    openElective: '',
  },
  assessmentScheme: {
    type: 'sum', // 'sum' or 'weighted'
    ciaWeight: 50,
    eseWeight: 50,
    defaultCiaMax: 50,
    defaultEseMax: 50,
    minPassPercentage: 45,
  },
  gradeScale: DEFAULT_GRADE_SCALE,
  theme: 'system', // 'light', 'dark', 'system'
};

export const SEMESTERS = [
  { id: 'sem-1', number: 1, name: 'Semester 1', shortName: 'S1', academicYear: '', status: 'Upcoming' },
  { id: 'sem-2', number: 2, name: 'Semester 2', shortName: 'S2', academicYear: '', status: 'Upcoming' },
  { id: 'sem-3', number: 3, name: 'Semester 3', shortName: 'S3', academicYear: '', status: 'Upcoming' },
  { id: 'sem-4', number: 4, name: 'Semester 4', shortName: 'S4', academicYear: '', status: 'Upcoming' },
  { id: 'sem-5', number: 5, name: 'Semester 5', shortName: 'S5', academicYear: '', status: 'Upcoming' },
  { id: 'sem-6', number: 6, name: 'Semester 6', shortName: 'S6', academicYear: '', status: 'Upcoming' },
  { id: 'sem-7', number: 7, name: 'Semester 7', shortName: 'S7', academicYear: '', status: 'Upcoming' },
  { id: 'sem-8', number: 8, name: 'Semester 8', shortName: 'S8', academicYear: '', status: 'Upcoming' },
];

export const INITIAL_SEMESTERS_DATA = {
  'sem-1': [],
  'sem-2': [],
  'sem-3': [],
  'sem-4': [],
  'sem-5': [],
  'sem-6': [],
  'sem-7': [],
  'sem-8': [],
};

export const INITIAL_SEMESTER_5_SUBJECTS = INITIAL_SEMESTERS_DATA['sem-5'];
export const INITIAL_MINOR_SUBJECTS = [];
export const INITIAL_ELECTIVE_SUBJECTS = [];
export const INITIAL_PAST_SEMESTERS = [];
export const INITIAL_EXAMS = [];
export const INITIAL_ACTIVITIES = [];
export const INITIAL_NOTES = [];
