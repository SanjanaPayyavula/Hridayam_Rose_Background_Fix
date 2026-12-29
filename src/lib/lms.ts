import type { ITvedantCourse } from '../data/itvedantData';
export interface CourseProgress { done: string[]; notes: Record<string, string>; last?: string }
export type Progress = Record<string, CourseProgress>;
const KEY = 'hridayam_lms_v1';
export const lessonId = (m: number, i: number) => `${m}.${i}`;
export const lessonsOf = (c: ITvedantCourse) =>
  c.curriculum.flatMap((m) => m.topics.map((title, i) => ({ id: lessonId(m.moduleNumber, i), title, module: m })));
export function percent(c: ITvedantCourse, p?: CourseProgress) {
  const all = lessonsOf(c);
  return all.length ? Math.round((all.filter((l) => p?.done.includes(l.id)).length / all.length) * 100) : 0;
}
export function load(): Progress {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '{}');
    return v && typeof v === 'object' ? v : {};
  } catch { return {}; }
}
export function save(p: Progress) {
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* storage blocked: progress lasts this visit */ }
}
