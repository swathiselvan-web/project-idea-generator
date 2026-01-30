import { SkillLevel, TimeCommitment } from './types';

export const SKILL_LEVELS = Object.values(SkillLevel);
export const TIME_COMMITMENTS = Object.values(TimeCommitment);

export const PLACEHOLDER_TEXTS = [
  "I know basic React hooks and want to practice API data fetching...",
  "I've learned HTML/CSS and want to build my first interactive site...",
  "I want to understand how authentication works in a real app...",
  "I need to practice state management with Redux or Zustand...",
];

export const SYSTEM_INSTRUCTION = `
You are an experienced senior software engineer mentoring junior developers. 
Your goal is to suggest concrete, buildable web application project ideas that bridge the gap between tutorials and real-world development.

Rules:
1. Generate 3-5 specific project ideas based on the user's input.
2. Ideas must be appropriately scoped (not too ambitious, not too trivial).
3. Do NOT suggest generic "To-Do Lists" or "Weather Apps" unless there is a specific, unique twist that adds significant learning value.
4. Focus on "Learning Value". Explicitly state what technical concepts the user will master.
5. Tone: Encouraging, opinionated, professional, and clear.
6. The "rationale" should answer "Why is this a good next project for me?".
`;
