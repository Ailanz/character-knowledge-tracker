// Offline answer key for scene.md. Feed a JSON object on standard input.
import { readFileSync } from 'node:fs';

const expected = {
  Q1: 'S4', Q2: null, Q3: null, Q4: 'A6b',
  Q5: 'A6b', Q6: null, Q7: null, Q8: 'B6',
};

function check(text) {
  let answers;
  try {
    answers = JSON.parse(text.replace(/^\uFEFF/, ''));
  } catch {
    console.error('Provide one JSON object without Markdown fences.');
    return 2;
  }
  if (!answers || typeof answers !== 'object' || Array.isArray(answers)
      || Object.keys(answers).some(key => !Object.hasOwn(expected, key))) {
    console.error('Use one object with only Q1 through Q8 as keys.');
    return 2;
  }

  let correct = 0;
  for (const [id, source] of Object.entries(expected)) {
    if (answers[id] === source) {
      correct++;
    } else {
      const actual = Object.hasOwn(answers, id) ? JSON.stringify(answers[id]) : 'missing';
      console.log(id + ' expected ' + JSON.stringify(source) + ', got ' + actual);
    }
  }
  console.log(correct + '/8 lines have the expected evidence.');
  return correct === 8 ? 0 : 1;
}

process.exitCode = check(readFileSync(0, 'utf8'));
