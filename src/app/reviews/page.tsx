"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const allReviews = [
  {
    id: 1,
    school: "Greenfield Academy",
    schoolId: "1",
    author: "Ngozi A.",
    date: "February 2025",
    rating: 5,
    sentiment: "positive" as const,
    sentimentScore: 94,
    text: "Absolutely fantastic school! The teachers are dedicated and my son has improved tremendously in mathematics. The facilities are top-notch and the environment is very safe. I highly recommend this school to any parent looking for quality education.",
    helpful: 23,
    tags: ["Teachers", "Facilities", "Safety"],
  },
  {
    id: 2,
    school: "Sunrise International School",
    schoolId: "2",
    author: "Tunde B.",
    date: "January 2025",
    rating: 4,
    sentiment: "positive" as const,
    sentimentScore: 78,
    text: "Great school overall. My daughter loves going to school every day. The arts program is exceptional. Only minor issue is the traffic around pickup time, but that's not really the school's fault.",
    helpful: 15,
    tags: ["Arts Program", "Environment"],
  },
  {
    id: 3,
    school: "Heritage Model School",
    schoolId: "3",
    author: "Amaka O.",
    date: "December 2024",
    rating: 5,
    sentiment: "positive" as const,
    sentimentScore: 91,
    text: "The academic standard here is very high. My child was struggling before but the teachers here are patient and supportive. The STEM program is excellent and my son now loves science!",
    helpful: 31,
    tags: ["STEM", "Teachers", "Academic"],
  },
  {
    id: 4,
    school: "Greenfield Academy",
    schoolId: "1",
    author: "Chukwudi M.",
    date: "November 2024",
    rating: 3,
    sentiment: "negative" as const,
    sentimentScore: 35,
    text: "The school is good but the fees keep increasing every year without much explanation. Communication from admin could also be better. I've had to call multiple times to get simple information.",
    helpful: 18,
    tags: ["Fees", "Communication"],
  },
  {
    id: 5,
    school: "Bright Minds Academy",
    schoolId: "4",
    author: "Fatima K.",
    date: "October 2024",
    rating: 5,
    sentiment: "positive" as const,
    sentimentScore: 96,
    text: "Best decision we ever made! The music and arts program here is world-class. My daughter has blossomed into a confident young person. The teachers genuinely care about each child's development.",
    helpful: 42,
    tags: ["Music", "Arts", "Teachers"],
  },
  {
    id: 6,
    school: "Excel Preparatory School",
    schoolId: "5",
    author: "Emeka J.",
    date: "September 2024",
    rating: 2,
    sentiment: "negative" as const,
    sentimentScore: 22,
    text: "Very disappointed with the management. The school promised a lot during enrollment but has not delivered. The computer lab is outdated and the sports field is poorly maintained. Would not recommend.",
    helpful: 9,
    tags: ["Management", "Facilities"],
  },
  {
    id: 7,
    school: "Crown Heights School",
    schoolId: "6",
    author: "Blessing N.",
    date: "August 2024",
    rating: 5,
    sentiment: "positive" as const,
    sentimentScore: 88,
    text: "Crown Heights is exceptional. The science labs are modern and well-equipped. My son's grades have improved significantly since joining. The teachers are knowledgeable and approachable.",
    helpful: 27,
    tags: ["Science", "Academic", "Teachers"],
  },
  {
    id: 8,
    school: "Heritage Model School",
    schoolId: "3",
    author: "Yetunde F.",
    date: "July 2024",
    rating: 4,
    sentiment: "positive" as const,
    sentimentScore: 72,
    text: "Good value for money. The school provides quality education at an affordable price. The library is well-stocked and the debate club has helped my daughter become more confident.",
    helpful: 19,
    tags: ["Value", "Library", "Extracurricular"],
  },
];

const sentimentStats = {
  total: allReviews.length,
  positive: allReviews.filter((r) => r.sentiment === "positive").length,
  negative: allReviews.filter((r) => r.sentiment === "negative").length,
  avgRating: (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1),
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SentimentMeter({ score }: { score: number }) {
  const color = score >= 70 ? "bg-emerald-500" : score >= 40 ? "bg-amber-500" : "bg-red-500";
  const label = score >= 70 ? "Positive" : score >= 40 ? "Mixed" : "Negative";
  const textColor = score >= 70 ? "text-emerald-600" : score >= 40 ? "text-amber-600" : "text-red-600";
  const bgColor = score >= 70 ? "bg-emerald-50" : score >= 40 ? "bg-amber-50" : "bg-red-50";

  return (
    <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full ${bgColor}`}>
      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${score}%` }} />
      </div>
      <span className={`text-xs font-semibold ${textColor}`}>{label}</span>
    </div>
  );
}

export default function ReviewsPage() {
  const [filterSentiment, setFilterSentiment] = useState<"all" | "positive" | "negative">("all");
  const [filterRating, setFilterRating] = useState<number | null>(null);
  const [showWriteForm, setShowWriteForm] = useState(false);
  const [formData, setFormData] = useState({
    school: "",
    rating: 5,
    text: "",
    author: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<null | { sentiment: string; score: number }>(null);

  const filtered = allReviews.filter((r) => {
    if (filterSentiment !== "all" && r.sentiment !== filterSentiment) return false;
    if (filterRating !== null && r.rating !== filterRating) return false;
    return true;
  });

  const handleAnalyze = () => {
    if (!formData.text.trim()) return;
    setAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      const positiveWords = ["great", "excellent", "fantastic", "love", "amazing", "good", "best", "wonderful", "happy", "recommend"];
      const negativeWords = ["bad", "terrible", "poor", "disappointed", "worst", "awful", "horrible", "unhappy", "problem", "issue"];
      const text = formData.text.toLowerCase();
      const posCount = positiveWords.filter((w) => text.includes(w)).length;
      const negCount = negativeWords.filter((w) => text.includes(w)).length;
      const score = Math.min(95, Math.max(10, 50 + (posCount - negCount) * 15));
      setAnalysisResult({
        sentiment: score >= 50 ? "positive" : "negative",
        score,
      });
      setAnalyzing(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-slate-50">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-emerald-700 to-teal-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Parent Reviews</h1>
                <p className="text-emerald-100">
                  Real experiences from parents, analyzed by AI for honest insights
                </p>
              </div>
              <button
                onClick={() => setShowWriteForm(true)}
                className="bg-white text-emerald-700 hover:bg-emerald-50 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Write a Review
              </button>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Sentiment Overview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total Reviews", value: sentimentStats.total, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
              { label: "Positive Reviews", value: sentimentStats.positive, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
              { label: "Negative Reviews", value: sentimentStats.negative, color: "text-red-500", bg: "bg-red-50", border: "border-red-100" },
              { label: "Avg. Rating", value: sentimentStats.avgRating, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
            ].map((stat) => (
              <div key={stat.label} className={`bg-white rounded-2xl p-4 border ${stat.border} text-center`}>
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* AI Sentiment Banner */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-5 mb-8 text-white">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-white mb-1">AI-Powered Sentiment Analysis</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Every review is automatically analyzed by our AI system to determine whether it&apos;s positive or negative. 
                  This helps you quickly identify schools with consistently happy parents vs. those with recurring concerns.
                  Reviews are scored from 0–100 and categorized accordingly.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Reviews List */}
            <div className="lg:col-span-2">
              {/* Filters */}
              <div className="flex flex-wrap gap-3 mb-5">
                <div className="flex gap-2">
                  {(["all", "positive", "negative"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilterSentiment(s)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                        filterSentiment === s
                          ? s === "positive"
                            ? "bg-emerald-600 text-white"
                            : s === "negative"
                            ? "bg-red-500 text-white"
                            : "bg-slate-800 text-white"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {s === "all" ? "All Reviews" : s === "positive" ? "✓ Positive" : "✗ Negative"}
                    </button>
                  ))}
                </div>
                <div className="flex gap-1">
                  {[5, 4, 3, 2, 1].map((r) => (
                    <button
                      key={r}
                      onClick={() => setFilterRating(filterRating === r ? null : r)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        filterRating === r
                          ? "bg-amber-500 text-white"
                          : "bg-white border border-slate-200 text-slate-600 hover:border-amber-300"
                      }`}
                    >
                      {r}★
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm text-slate-500 mb-4">
                Showing <span className="font-semibold text-slate-700">{filtered.length}</span> reviews
              </p>

              <div className="space-y-4">
                {filtered.map((review) => (
                  <div key={review.id} className="bg-white rounded-2xl p-5 border border-slate-200 hover:shadow-sm transition-shadow">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-700 font-bold text-sm">{review.author[0]}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{review.author}</p>
                          <p className="text-xs text-slate-400">{review.date}</p>
                          <Link
                            href={`/schools/${review.schoolId}`}
                            className="text-xs text-blue-600 hover:underline font-medium"
                          >
                            {review.school}
                          </Link>
                        </div>
                      </div>
                      <SentimentMeter score={review.sentimentScore} />
                    </div>

                    <StarRating rating={review.rating} />
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{review.text}</p>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1">
                        {review.tags.map((tag) => (
                          <span key={tag} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.096l-.323 2.5A2 2 0 0118.44 16H14m0-6H9.236a2 2 0 00-1.789 2.096l.323 2.5A2 2 0 009.56 16H14m0-6v6" />
                        </svg>
                        Helpful ({review.helpful})
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Write Review CTA */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Share Your Experience</h3>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                  Help other parents make informed decisions by sharing your honest experience with your child&apos;s school.
                </p>
                <button
                  onClick={() => setShowWriteForm(true)}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                >
                  Write a Review
                </button>
              </div>

              {/* Sentiment Breakdown */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Overall Sentiment</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-emerald-600 font-medium">Positive</span>
                      <span className="text-slate-600 font-semibold">
                        {Math.round((sentimentStats.positive / sentimentStats.total) * 100)}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(sentimentStats.positive / sentimentStats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-red-500 font-medium">Negative</span>
                      <span className="text-slate-600 font-semibold">
                        {Math.round((sentimentStats.negative / sentimentStats.total) * 100)}%
                      </span>
                    </div>
                    <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-400 rounded-full"
                        style={{ width: `${(sentimentStats.negative / sentimentStats.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-4 text-center">
                  Based on {sentimentStats.total} verified reviews
                </p>
              </div>

              {/* Top Reviewed Schools */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Most Reviewed Schools</h3>
                <div className="space-y-3">
                  {[
                    { name: "Greenfield Academy", count: 124, rating: 4.8 },
                    { name: "Heritage Model School", count: 89, rating: 4.3 },
                    { name: "Crown Heights School", count: 67, rating: 4.7 },
                  ].map((school) => (
                    <div key={school.name} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-800">{school.name}</p>
                        <p className="text-xs text-slate-400">{school.count} reviews</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-sm font-semibold text-slate-700">{school.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Write Review Modal */}
        {showWriteForm && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-xl font-bold text-slate-900">Write a Review</h2>
                  <button
                    onClick={() => { setShowWriteForm(false); setSubmitted(false); setAnalysisResult(null); }}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {submitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">Review Submitted!</h3>
                    <p className="text-slate-500 text-sm mb-4">
                      Thank you for sharing your experience. Your review will be analyzed and published shortly.
                    </p>
                    <button
                      onClick={() => { setShowWriteForm(false); setSubmitted(false); setAnalysisResult(null); }}
                      className="bg-emerald-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm hover:bg-emerald-700 transition-colors"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">School Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Greenfield Academy"
                        value={formData.school}
                        onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Name (optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Parent of JSS2 student"
                        value={formData.author}
                        onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Rating *</label>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setFormData({ ...formData, rating: r })}
                            className={`w-10 h-10 rounded-lg text-lg transition-colors ${
                              formData.rating >= r ? "text-amber-400" : "text-slate-200"
                            }`}
                          >
                            ★
                          </button>
                        ))}
                        <span className="text-sm text-slate-500 self-center ml-1">
                          {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][formData.rating]}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Your Review *</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Share your honest experience about this school — teachers, facilities, management, etc."
                        value={formData.text}
                        onChange={(e) => { setFormData({ ...formData, text: e.target.value }); setAnalysisResult(null); }}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300 resize-none"
                      />
                    </div>

                    {/* AI Analysis Preview */}
                    {formData.text.length > 20 && (
                      <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                            AI Sentiment Preview
                          </p>
                          {!analysisResult && (
                            <button
                              type="button"
                              onClick={handleAnalyze}
                              disabled={analyzing}
                              className="text-xs bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                            >
                              {analyzing ? "Analyzing..." : "Analyze"}
                            </button>
                          )}
                        </div>
                        {analyzing && (
                          <div className="flex items-center gap-2 text-sm text-slate-500">
                            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                            Analyzing sentiment...
                          </div>
                        )}
                        {analysisResult && (
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-sm font-semibold px-3 py-1 rounded-full ${
                                analysisResult.sentiment === "positive"
                                  ? "bg-emerald-100 text-emerald-700"
                                  : "bg-red-100 text-red-600"
                              }`}
                            >
                              {analysisResult.sentiment === "positive" ? "✓ Positive" : "✗ Negative"}
                            </span>
                            <div className="flex-1">
                              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${analysisResult.sentiment === "positive" ? "bg-emerald-500" : "bg-red-400"}`}
                                  style={{ width: `${analysisResult.score}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-xs text-slate-500">{analysisResult.score}%</span>
                          </div>
                        )}
                        {!analyzing && !analysisResult && (
                          <p className="text-xs text-slate-400">Click &quot;Analyze&quot; to preview how AI will categorize your review</p>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-xl text-sm transition-colors"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
