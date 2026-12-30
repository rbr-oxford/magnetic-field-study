# Magnetic field study site

A free study site for the Magnetic Field chapter (Unit 16) of NEB Class 12 Physics, Nepal.

**Live site:** https://rbr-oxford.github.io/magnetic-field-study/

- 13 illustrated lessons covering syllabus 16.1 to 16.8, with derivations
- 38 numericals with answer checking and step-by-step solutions
- 43 written questions with model answers, and 41 MCQs with explanations
- A formula sheet that says what every letter and angle means

Exam-year labels come from public question collections, not from official NEB papers. Progress is saved in the browser only.

## Run it locally

There is no build step. Serve the folder and open http://localhost:8000:

```
python -m http.server 8000
```

Maths is drawn by KaTeX from a CDN, so the page needs an internet connection.

## Files

| File | Holds |
| --- | --- |
| `lessons.js` | Lesson text and derivations |
| `numericals.js` | Problems, answers and steps |
| `questions.js` | Written questions, MCQs and formulas |
| `figures.js` | SVG diagrams |
| `app.js`, `style.css` | Pages and styling |

## Checks

```
node checks/check_site.js
python checks/verify_physics.py
```

The first compares every numerical answer with a separate calculation. The second tests the main formulas against numerical simulations.
