"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const questions = [
  {
    id: 1,
    subject: "Mathematics",
    level: "Primary",
    question: "What is 15 × 8?",
    options: ["100", "110", "120", "130"],
    correct: 2,
    difficulty: "Easy",
  },
  {
    id: 2,
    subject: "English",
    level: "Primary",
    question: "Which of the following is a synonym for 'happy'?",
    options: ["Sad", "Joyful", "Angry", "Tired"],
    correct: 1,
    difficulty: "Easy",
  },
  {
    id: 3,
    subject: "Mathematics",
    level: "Junior Secondary",
    question: "Solve for x: 3x + 7 = 22",
    options: ["x = 3", "x = 4", "x = 5", "x = 6"],
    correct: 2,
    difficulty: "Medium",
  },
  {
    id: 4,
    subject: "Science",
    level: "Primary",
    question: "What is the chemical symbol for water?",
    options: ["CO₂", "H₂O", "O₂", "NaCl"],
    correct: 1,
    difficulty: "Easy",
  },
  {
    id: 5,
    subject: "English",
    level: "Junior Secondary",
    question: "Identify the correct sentence:",
    options: [
      "She don't like apples.",
      "She doesn't likes apples.",
      "She doesn't like apples.",
      "She not like apples.",
    ],
    correct: 2,
    difficulty: "Medium",
  },
  {
    id: 6,
    subject: "Mathematics",
    level: "Senior Secondary",
    question: "What is the value of sin(90°)?",
    options: ["0", "0.5", "1", "√2/2"],
    correct: 2,
    difficulty: "Hard",
  },
  {
    id: 7,
    subject: "Science",
    level: "Junior Secondary",
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    correct: 2,
    difficulty: "Medium",
  },
  {
    id: 8,
    subject: "General Knowledge",
    level: "Primary",
    question: "How many continents are there on Earth?",
    options: ["5", "6", "7", "8"],
    correct: 2,
    difficulty: "Easy",
  },
  {
    id: 9,
    subject: "Mathematics",
    level: "Junior Secondary",
    question: "What is the area of a rectangle with length 8cm and width 5cm?",
    options: ["26 cm²", "40 cm²", "13 cm²", "45 cm²"],
    correct: 1,
    difficulty: "Medium",
  },
  {
    id: 10,
    subject: "English",
    level: "Senior Secondary",
    question: "What literary device is used in: 'The wind whispered through the trees'?",
    options: ["Simile", "Metaphor", "Personification", "Alliteration"],
    correct: 2,
    difficulty: "Hard",
  },
];

const recommendedSchools = [
  {
    level: "Excellent",
    minScore: 80,
    schools: [
      { name: "Sunrise International School", type: "International", rating: 4.6, id: "2" },
      { name: "Crown Heights School", type: "Private", rating: 4.7, id: "6" },
    ],
    message: "Your child shows exceptional academic ability! These top-tier schools will challenge and nurture their potential.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
  },
  {
    level: "Good",
    minScore: 60,
    schools: [
      { name: "Greenfield Academy", type: "Private", rating: 4.8, id: "1" },
      { name: "Bright Minds Academy", type: "Private", rating: 4.5, id: "4" },
    ],
    message: "Your child has a solid academic foundation. These schools will help them grow further.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    level: "Developing",
    minScore: 0,
    schools: [
      { name: "Heritage Model School", type: "Government", rating: 4.3, id: "3" },
      { name: "Excel Preparatory School", type: "Private", rating: 4.2, id: "5" },
    ],
    message: "These schools offer excellent support programs to help your child build a strong academic foundation.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
  },
];

type AssessmentStep = "intro" | "info" | "assessment" | "results";

export default function AssessmentPage() {
  const [step, setStep] = useState<AssessmentStep>("intro");
  const [childInfo, setChildInfo] = useState({ name: "", age: "", currentClass: "" });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [warningShown, setWarningShown] = useState(false);
  const [fullscreenWarning, setFullscreenWarning] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  // Anti-cheating: detect tab switching
  useEffect(() => {
    if (step !== "assessment") return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => {
          const newCount = prev + 1;
          if (newCount >= 2) {
            setWarningShown(true);
          }
          return newCount;
        });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [step]);

  // Anti-cheating: detect window blur (switching apps)
  useEffect(() => {
    if (step !== "assessment") return;

    const handleBlur = () => {
      setFullscreenWarning(true);
      setTimeout(() => setFullscreenWarning(false), 3000);
    };

    window.addEventListener("blur", handleBlur);
    return () => window.removeEventListener("blur", handleBlur);
  }, [step]);

  // Timer countdown
  const handleFinish = useCallback(() => {
    setStep("results");
  }, []);

  useEffect(() => {
    if (step !== "assessment") return;
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          // Schedule step transition outside of setState updater
          setTimeout(() => setStep("results"), 0);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(answers[currentQuestion + 1]);
    } else {
      handleFinish();
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[currentQuestion - 1]);
    }
  };

  const calculateScore = () => {
    const correct = answers.filter((a, i) => a === questions[i].correct).length;
    return Math.round((correct / questions.length) * 100);
  };

  const getRecommendation = (score: number) => {
    return recommendedSchools.find((r) => score >= r.minScore) || recommendedSchools[2];
  };

  const score = step === "results" ? calculateScore() : 0;
  const recommendation = step === "results" ? getRecommendation(score) : null;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-slate-50">
        {/* Page Header */}
        {step !== "assessment" && (
          <section className="bg-gradient-to-r from-violet-700 to-indigo-600 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Student Assessment</h1>
              <p className="text-violet-100">
                Evaluate your child&apos;s academic level and get personalized school recommendations
              </p>
            </div>
          </section>
        )}

        <div className={`max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 ${step === "assessment" ? "py-4" : "py-10"}`}>
          {/* INTRO STEP */}
          {step === "intro" && (
            <div className="space-y-6">
              {/* Overview */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">About This Assessment</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Our student assessment is designed to evaluate your child&apos;s current academic level across key subjects. 
                  Based on the results, we&apos;ll recommend the most suitable schools that match their abilities and learning needs.
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: "Questions", value: "10", icon: "📝" },
                    { label: "Duration", value: "10 min", icon: "⏱️" },
                    { label: "Subjects", value: "4", icon: "📚" },
                    { label: "Free", value: "100%", icon: "🎁" },
                  ].map((item) => (
                    <div key={item.label} className="bg-slate-50 rounded-xl p-3 text-center">
                      <div className="text-2xl mb-1">{item.icon}</div>
                      <div className="font-bold text-slate-900">{item.value}</div>
                      <div className="text-xs text-slate-500">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subjects */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Subjects Covered</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { subject: "Mathematics", topics: "Arithmetic, Algebra, Geometry", color: "bg-blue-50 border-blue-100 text-blue-700" },
                    { subject: "English Language", topics: "Grammar, Vocabulary, Comprehension", color: "bg-emerald-50 border-emerald-100 text-emerald-700" },
                    { subject: "Basic Science", topics: "Biology, Chemistry, Physics", color: "bg-amber-50 border-amber-100 text-amber-700" },
                    { subject: "General Knowledge", topics: "Geography, History, Current Affairs", color: "bg-violet-50 border-violet-100 text-violet-700" },
                  ].map((s) => (
                    <div key={s.subject} className={`rounded-xl p-3 border ${s.color}`}>
                      <p className="font-semibold text-sm">{s.subject}</p>
                      <p className="text-xs opacity-70 mt-0.5">{s.topics}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Anti-cheating notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-amber-800 mb-1">Assessment Integrity Notice</h3>
                    <p className="text-sm text-amber-700 leading-relaxed">
                      This assessment uses anti-cheating protocols. Switching tabs or windows will be detected and flagged. 
                      Please ensure your child completes the assessment independently for accurate results and school recommendations.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep("info")}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3.5 rounded-xl transition-colors"
              >
                Start Assessment →
              </button>
            </div>
          )}

          {/* INFO STEP */}
          {step === "info" && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Child&apos;s Information</h2>
              <p className="text-slate-500 text-sm mb-6">
                This helps us tailor the assessment and recommendations to your child&apos;s age group.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Child&apos;s Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chidi"
                    value={childInfo.name}
                    onChange={(e) => setChildInfo({ ...childInfo, name: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Age *</label>
                  <select
                    value={childInfo.age}
                    onChange={(e) => setChildInfo({ ...childInfo, age: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 bg-white"
                  >
                    <option value="">Select age</option>
                    {Array.from({ length: 13 }, (_, i) => i + 5).map((age) => (
                      <option key={age} value={age}>{age} years old</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Class *</label>
                  <select
                    value={childInfo.currentClass}
                    onChange={(e) => setChildInfo({ ...childInfo, currentClass: e.target.value })}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 bg-white"
                  >
                    <option value="">Select class</option>
                    <optgroup label="Nursery">
                      <option>Nursery 1</option>
                      <option>Nursery 2</option>
                    </optgroup>
                    <optgroup label="Primary">
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n}>Primary {n}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Junior Secondary">
                      {[1, 2, 3].map((n) => (
                        <option key={n}>JSS {n}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Senior Secondary">
                      {[1, 2, 3].map((n) => (
                        <option key={n}>SS {n}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setStep("intro")}
                    className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold py-3 rounded-xl text-sm transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => {
                      if (childInfo.name && childInfo.age && childInfo.currentClass) {
                        setStep("assessment");
                      }
                    }}
                    disabled={!childInfo.name || !childInfo.age || !childInfo.currentClass}
                    className="flex-1 bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                  >
                    Begin Assessment →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ASSESSMENT STEP */}
          {step === "assessment" && (
            <div className="min-h-screen bg-slate-50">
              {/* Anti-cheat warning banner */}
              {fullscreenWarning && (
                <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-3 z-50 text-sm font-semibold animate-pulse">
                  ⚠️ Warning: Please stay on this page during the assessment!
                </div>
              )}

              {/* Tab switch warning modal */}
              {warningShown && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center">
                    <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Tab Switch Detected!</h3>
                    <p className="text-slate-500 text-sm mb-4">
                      You have switched tabs {tabSwitchCount} time(s). This has been recorded. 
                      Please complete the assessment without switching tabs for accurate results.
                    </p>
                    <button
                      onClick={() => setWarningShown(false)}
                      className="bg-red-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm hover:bg-red-700 transition-colors"
                    >
                      I Understand, Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Assessment Header */}
              <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
                <div className="max-w-3xl mx-auto px-4 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-600">
                        Question {currentQuestion + 1} of {questions.length}
                      </span>
                      {tabSwitchCount > 0 && (
                        <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">
                          ⚠️ {tabSwitchCount} tab switch{tabSwitchCount > 1 ? "es" : ""} detected
                        </span>
                      )}
                    </div>
                    <div className={`flex items-center gap-2 font-mono font-bold text-lg ${timeLeft < 60 ? "text-red-600" : "text-slate-700"}`}>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {formatTime(timeLeft)}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-violet-600 rounded-full transition-all"
                      style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Question */}
              <div className="max-w-3xl mx-auto px-4 py-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 mb-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-semibold bg-violet-100 text-violet-700 px-2.5 py-1 rounded-full">
                      {questions[currentQuestion].subject}
                    </span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      questions[currentQuestion].difficulty === "Easy"
                        ? "bg-emerald-100 text-emerald-700"
                        : questions[currentQuestion].difficulty === "Medium"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-red-100 text-red-600"
                    }`}>
                      {questions[currentQuestion].difficulty}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-slate-900 mb-6">
                    {questions[currentQuestion].question}
                  </h2>

                  <div className="space-y-3">
                    {questions[currentQuestion].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all font-medium text-sm ${
                          selectedAnswer === index
                            ? "border-violet-500 bg-violet-50 text-violet-800"
                            : "border-slate-200 hover:border-violet-300 hover:bg-violet-50/50 text-slate-700"
                        }`}
                      >
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold mr-3 ${
                          selectedAnswer === index
                            ? "bg-violet-600 text-white"
                            : "bg-slate-100 text-slate-500"
                        }`}>
                          {["A", "B", "C", "D"][index]}
                        </span>
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Question Navigation */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={handlePrev}
                    disabled={currentQuestion === 0}
                    className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    ← Previous
                  </button>

                  {/* Question dots */}
                  <div className="flex gap-1.5">
                    {questions.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setCurrentQuestion(i); setSelectedAnswer(answers[i]); }}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          i === currentQuestion
                            ? "bg-violet-600"
                            : answers[i] !== null
                            ? "bg-violet-300"
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>

                  {currentQuestion === questions.length - 1 ? (
                    <button
                      onClick={handleFinish}
                      className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-colors"
                    >
                      Submit →
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-colors"
                    >
                      Next →
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* RESULTS STEP */}
          {step === "results" && recommendation && (
            <div className="space-y-6">
              {/* Score Card */}
              <div className={`bg-white rounded-2xl p-6 border ${recommendation.border} text-center`}>
                <div className={`w-24 h-24 ${recommendation.bg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className={`text-3xl font-bold ${recommendation.color}`}>{score}%</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">
                  {childInfo.name ? `${childInfo.name}'s Results` : "Assessment Results"}
                </h2>
                <span className={`inline-block text-sm font-semibold px-3 py-1 rounded-full ${recommendation.badge} mb-3`}>
                  {recommendation.level} Performance
                </span>
                <p className={`text-sm ${recommendation.color} font-medium`}>{recommendation.message}</p>

                {tabSwitchCount > 0 && (
                  <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-700">
                    ⚠️ Note: {tabSwitchCount} tab switch{tabSwitchCount > 1 ? "es were" : " was"} detected during this assessment.
                  </div>
                )}
              </div>

              {/* Score Breakdown */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Score Breakdown</h3>
                <div className="space-y-3">
                  {["Mathematics", "English", "Science", "General Knowledge"].map((subject) => {
                    const subjectQs = questions.filter((q) => q.subject === subject || q.subject === "English Language");
                    const subjectAnswers = questions
                      .map((q, i) => ({ q, i }))
                      .filter(({ q }) => q.subject === subject || (subject === "English" && q.subject === "English"));
                    const correct = subjectAnswers.filter(({ q, i }) => answers[i] === q.correct).length;
                    const total = subjectAnswers.length || 1;
                    const pct = Math.round((correct / total) * 100);
                    void subjectQs;
                    return (
                      <div key={subject}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-slate-700">{subject}</span>
                          <span className="text-slate-500">{correct}/{total} correct</span>
                        </div>
                        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${pct >= 70 ? "bg-emerald-500" : pct >= 40 ? "bg-amber-500" : "bg-red-400"}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recommended Schools */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-1">Recommended Schools</h3>
                <p className="text-sm text-slate-500 mb-4">Based on your child&apos;s assessment results</p>
                <div className="space-y-3">
                  {recommendation.schools.map((school) => (
                    <Link
                      key={school.id}
                      href={`/schools/${school.id}`}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-xl flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm group-hover:text-blue-600 transition-colors">
                            {school.name}
                          </p>
                          <p className="text-xs text-slate-500">{school.type} School</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold text-slate-700">{school.rating}</span>
                        <svg className="w-4 h-4 text-slate-400 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/schools"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl text-sm text-center transition-colors"
                >
                  Browse All Schools
                </Link>
                <button
                  onClick={() => {
                    setStep("intro");
                    setAnswers(new Array(questions.length).fill(null));
                    setCurrentQuestion(0);
                    setTimeLeft(600);
                    setTabSwitchCount(0);
                    setSelectedAnswer(null);
                  }}
                  className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold py-3 rounded-xl text-sm text-center transition-colors"
                >
                  Retake Assessment
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {step !== "assessment" && <Footer />}
    </div>
  );
}
