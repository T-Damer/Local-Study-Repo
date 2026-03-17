import { useState, useMemo } from "react";
import { SECTIONS, CODING_QUESTIONS, ARCHITECTURE_QUESTIONS } from "@/shared/questions-data";
import type { Question } from "@/shared/types";

const ALL_TAGS = Array.from(
  new Set([...CODING_QUESTIONS, ...ARCHITECTURE_QUESTIONS].flatMap((q) => q.tags))
).sort();

function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
      {tag}
    </span>
  );
}

function QuestionCard({
  question,
  onSelect,
}: {
  question: Question;
  onSelect: (q: Question) => void;
}) {
  return (
    <div
      className="group cursor-pointer rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-300 hover:shadow-md"
      onClick={() => onSelect(question)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="shrink-0 rounded-lg bg-gray-100 px-2.5 py-1 font-mono text-sm font-semibold text-gray-600">
            {question.number}
          </span>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
              question.type === "coding"
                ? "bg-emerald-50 text-emerald-700"
                : "bg-purple-50 text-purple-700"
            }`}
          >
            {question.type}
          </span>
        </div>
      </div>

      <h3 className="mt-3 text-base font-semibold text-gray-900 group-hover:text-blue-700">
        {question.title}
      </h3>
      <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{question.description}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {question.tags.slice(0, 4).map((tag) => (
          <TagBadge key={tag} tag={tag} />
        ))}
        {question.tags.length > 4 && (
          <span className="text-xs text-gray-400">+{question.tags.length - 4} more</span>
        )}
      </div>
    </div>
  );
}

function QuestionModal({
  question,
  onClose,
}: {
  question: Question;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"question" | "answer">("question");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative flex h-full max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-gray-500">
                {question.number}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                  question.type === "coding"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-purple-50 text-purple-700"
                }`}
              >
                {question.type}
              </span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-gray-900">{question.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="ml-4 shrink-0 rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tab bar */}
        <div className="flex border-b border-gray-200 px-6">
          <button
            onClick={() => setTab("question")}
            className={`mr-6 border-b-2 py-3 text-sm font-medium transition-colors ${
              tab === "question"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Question
          </button>
          <button
            onClick={() => setTab("answer")}
            className={`border-b-2 py-3 text-sm font-medium transition-colors ${
              tab === "answer"
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Answer
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <div className="mb-4 rounded-lg bg-gray-50 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">File path</p>
            <p className="mt-0.5 font-mono text-sm text-gray-700">
              interview/{tab === "question" ? question.questionFile : question.answerFile}
            </p>
          </div>

          <div className="mb-4 flex flex-wrap gap-1.5">
            {question.tags.map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-950 p-5">
            <p className="text-sm leading-relaxed text-gray-300">
              {tab === "question" ? (
                <>
                  <span className="block font-mono text-xs text-gray-500 mb-3">
                    // Open this file in your editor to see the full question
                  </span>
                  <span className="text-gray-200">{question.description}</span>
                  <span className="mt-4 block text-gray-400 text-xs">
                    → {question.questionFile}
                  </span>
                </>
              ) : (
                <>
                  <span className="block font-mono text-xs text-gray-500 mb-3">
                    // Open this file in your editor to see the complete answer
                  </span>
                  <span className="text-gray-200">
                    Complete, interview-ready answer covering: {question.description}
                  </span>
                  <span className="mt-4 block text-gray-400 text-xs">
                    → {question.answerFile}
                  </span>
                </>
              )}
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3">
            <p className="text-sm text-amber-800">
              <span className="font-semibold">Tip:</span> Open the file path above in your code editor for the full{" "}
              {tab === "question" ? "question with code stubs" : "answer with explanations and working code"}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<"all" | "coding" | "architecture">("all");

  const filteredSections = useMemo(() => {
    return SECTIONS.map((section) => ({
      ...section,
      questions: section.questions.filter((q) => {
        const matchesType = activeType === "all" || q.type === activeType;
        const matchesTag = !activeTag || q.tags.includes(activeTag);
        const matchesSearch =
          !searchQuery ||
          q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesType && matchesTag && matchesSearch;
      }),
    })).filter((s) => s.questions.length > 0);
  }, [searchQuery, activeTag, activeType]);

  const totalShown = filteredSections.reduce((acc, s) => acc + s.questions.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white text-lg font-bold">
              ⚛
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Frontend Interview Prep</h1>
              <p className="text-sm text-gray-500">
                {CODING_QUESTIONS.length} coding + {ARCHITECTURE_QUESTIONS.length} architecture questions · React, Browser APIs, Next.js
              </p>
            </div>
          </div>

          {/* Search & filters */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <svg
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                placeholder="Search questions and tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-9 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="flex gap-2">
              {(["all", "coding", "architecture"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeType === type
                      ? "bg-blue-600 text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tag filter */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {ALL_TAGS.slice(0, 16).map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  activeTag === tag
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-5xl px-6 py-8">
        {filteredSections.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-500">No questions match your filters.</p>
            <button
              onClick={() => { setSearchQuery(""); setActiveTag(null); setActiveType("all"); }}
              className="mt-3 text-sm text-blue-600 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-gray-500">
              Showing {totalShown} question{totalShown !== 1 ? "s" : ""}
            </p>

            {filteredSections.map((section) => (
              <div key={section.id} className="mb-10">
                <h2 className="mb-4 text-lg font-semibold text-gray-900">
                  {section.label}
                  <span className="ml-2 text-sm font-normal text-gray-400">
                    ({section.questions.length})
                  </span>
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.questions.map((q) => (
                    <QuestionCard key={q.id} question={q} onSelect={setSelectedQuestion} />
                  ))}
                </div>
              </div>
            ))}
          </>
        )}

        {/* Footer */}
        <div className="mt-8 border-t border-gray-200 pt-6">
          <p className="text-center text-xs text-gray-400">
            All question and answer files are in{" "}
            <code className="rounded bg-gray-100 px-1 py-0.5 font-mono text-gray-600">
              interview/
            </code>{" "}
            — open them in your editor for the full content.
          </p>
        </div>
      </div>

      {/* Modal */}
      {selectedQuestion && (
        <QuestionModal
          question={selectedQuestion}
          onClose={() => setSelectedQuestion(null)}
        />
      )}
    </div>
  );
}
