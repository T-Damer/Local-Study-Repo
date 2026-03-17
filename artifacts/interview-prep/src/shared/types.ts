export interface Question {
  id: string;
  number: string;
  title: string;
  type: "coding" | "architecture";
  description: string;
  tags: string[];
  questionFile: string;
  answerFile: string;
}

export interface Section {
  id: string;
  label: string;
  questions: Question[];
}
