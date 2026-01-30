export enum SkillLevel {
  Beginner = 'Beginner (Just finished tutorials)',
  Intermediate = 'Intermediate (Built a few small things)',
  Advanced = 'Advanced (Looking for architecture challenges)'
}

export enum TimeCommitment {
  Weekend = 'Weekend (1-2 days)',
  Week = 'One Week (Evenings)',
  Month = 'One Month (Long term)'
}

export interface UserInput {
  context: string;
  skillLevel: SkillLevel;
  timeCommitment: TimeCommitment;
}

export interface ProjectIdea {
  title: string;
  description: string;
  learningOutcomes: string[];
  rationale: string;
}

export interface GenerationResponse {
  ideas: ProjectIdea[];
}
