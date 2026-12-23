// The learn modules, in the order they appear. GROUPS are the headings on the Learn screen.
import start from './start.js';
import preop from './preop.js';
import setup from './setup.js';
import induction from './induction.js';
import maintenance from './maintenance.js';
import pacu from './pacu.js';
import regional from './regional.js';
import patients from './patients.js';
import emergencies from './emergencies.js';

export const GROUPS = {
  start: 'Start here',
  workflow: 'Before, in and after OT',
  techniques: 'Regional and sedation',
  special: 'Special patients and on call',
};

export const MODULES = [start, preop, setup, induction, maintenance, pacu, regional, patients, emergencies];
