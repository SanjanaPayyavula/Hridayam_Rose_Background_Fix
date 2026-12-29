import React, { useEffect, useState } from 'react';
import type { ITvedantCourse } from '../data/itvedantData';
import { load, save, lessonsOf, lessonId, percent, type CourseProgress } from '../lib/lms';
import './lms.css';

export function LearnView({ courses }: { courses: ITvedantCourse[] }) {
  const [progress, setProgress] = useState(load);
  const [courseId, setCourseId] = useState<string | null>(null);
  const [lesson, setLesson] = useState('');
  const [query, setQuery] = useState('');
  useEffect(() => save(progress), [progress]);

  const course = courses.find((c) => c.id === courseId);
  const update = (id: string, change: (p: CourseProgress) => CourseProgress) =>
    setProgress((all) => ({ ...all, [id]: change(all[id] ?? { done: [], notes: {} }) }));
  const openLesson = (cid: string, id: string) => {
    setLesson(id);
    update(cid, (p) => ({ ...p, last: id }));
  };
  const openCourse = (c: ITvedantCourse) => {
    setCourseId(c.id);
    openLesson(c.id, progress[c.id]?.last ?? lessonsOf(c)[0]?.id ?? '');
    window.scrollTo(0, 0);
  };

  if (!course) {
    const match = courses.filter((c) => `${c.title} ${c.category}`.toLowerCase().includes(query.toLowerCase()));
    const mine = match.filter((c) => progress[c.id]);
    const rest = match.filter((c) => !progress[c.id]);
    const list = (items: ITvedantCourse[]) => (
      <ul className="rows">
        {items.map((c) => (
          <li key={c.id}>
            <div>
              <h3>{c.title}</h3>
              <div>{c.duration}, {c.curriculum.length} modules, {lessonsOf(c).length} lessons</div>
            </div>
            {progress[c.id] && <label>{percent(c, progress[c.id])}% done <progress max={100} value={percent(c, progress[c.id])} /></label>}
            <button className={progress[c.id] ? 'primary' : ''} onClick={() => openCourse(c)}>
              {progress[c.id] ? 'Continue' : 'Start learning'}
            </button>
          </li>
        ))}
      </ul>
    );
    return (
      <div className="lms"><div className="panel">
        <h1>Your learning space</h1>
        <p>Hridayam is owned by Belvo Ventures Group (BVG). Pick a course, work through its lessons and keep notes. Progress is saved in this browser.</p>
        <input aria-label="Search courses" placeholder="Search courses" value={query} onChange={(e) => setQuery(e.target.value)} />
        {mine.length > 0 && <><h2 style={{ marginTop: 24 }}>My courses</h2>{list(mine)}</>}
        <h2 style={{ marginTop: 24 }}>All courses</h2>
        {match.length === 0 ? <p>No course matches that search. Try a shorter word.</p> : list(rest)}
      </div></div>
    );
  }

  const all = lessonsOf(course);
  const index = Math.max(0, all.findIndex((l) => l.id === lesson));
  const current = all[index];
  const state = progress[course.id] ?? { done: [], notes: {} };
  const done = state.done.includes(current.id);
  const pct = percent(course, state);
  return (
    <div className="lms">
      <button onClick={() => setCourseId(null)}>All courses</button>
      <h1 style={{ marginTop: 16 }}>{course.title}</h1>
      <p><progress max={100} value={pct} aria-label="Course progress" /> {pct}% done</p>
      {pct === 100 && <p role="status"><strong>You have completed every lesson.</strong> Ask your mentor about project review and certification.</p>}
      <div className="split">
        <nav className="panel outline" aria-label="Course outline">
          {course.curriculum.map((m) => (
            <details key={m.moduleNumber} open={m.moduleNumber === current.module.moduleNumber || undefined}>
              <summary><strong>{m.moduleNumber}. {m.title}</strong></summary>
              {m.topics.map((t, i) => {
                const id = lessonId(m.moduleNumber, i);
                return (
                  <button key={id} aria-current={id === current.id} onClick={() => openLesson(course.id, id)}>
                    {state.done.includes(id) ? '✓ ' : ''}{t}
                  </button>
                );
              })}
            </details>
          ))}
        </nav>
        <article className="panel">
          <h2>{current.title}</h2>
          <p>Part of {current.module.title} ({current.module.duration}).</p>
          <p><strong>What this module builds:</strong> {current.module.skillsGained}</p>
          <label htmlFor="note">My notes for this lesson</label>
          <textarea id="note" rows={6} value={state.notes[current.id] ?? ''}
            onChange={(e) => update(course.id, (p) => ({ ...p, notes: { ...p.notes, [current.id]: e.target.value } }))} />
          <div className="tabs">
            <button disabled={index === 0} onClick={() => openLesson(course.id, all[index - 1].id)}>Previous lesson</button>
            <button className="primary" aria-pressed={done}
              onClick={() => update(course.id, (p) => ({ ...p, done: done ? p.done.filter((d) => d !== current.id) : [...p.done, current.id] }))}>
              {done ? 'Completed' : 'Mark complete'}
            </button>
            <button disabled={index === all.length - 1} onClick={() => openLesson(course.id, all[index + 1].id)}>Next lesson</button>
          </div>
        </article>
      </div>
    </div>
  );
}
