import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Mock data for school details
const schoolData = {
  id: "1",
  name: "Greenfield Academy",
  type: "Private",
  rating: 4.8,
  reviews: 124,
  location: "14 Admiralty Way, Lekki Phase 1, Lagos",
  distance: "1.2 km",
  established: 2005,
  students: 1200,
  teacherCount: 85,
  phone: "+234 801 234 5678",
  email: "info@greenfieldacademy.edu.ng",
  website: "www.greenfieldacademy.edu.ng",
  description:
    "Greenfield Academy is a leading private school in Lekki, Lagos, committed to providing world-class education in a nurturing environment. Our holistic approach combines academic excellence with character development, sports, and the arts.",
  badge: "Top Rated",
  badgeColor: "bg-amber-100 text-amber-700",
  fees: [
    { level: "Nursery (1–2)", termFee: "₦180,000", annualFee: "₦540,000" },
    { level: "Primary (1–6)", termFee: "₦250,000", annualFee: "₦750,000" },
    { level: "Junior Secondary (JSS 1–3)", termFee: "₦380,000", annualFee: "₦1,140,000" },
    { level: "Senior Secondary (SS 1–3)", termFee: "₦450,000", annualFee: "₦1,350,000" },
  ],
  facilities: [
    { name: "Science Laboratory", icon: "lab", available: true },
    { name: "Library", icon: "library", available: true },
    { name: "Swimming Pool", icon: "pool", available: true },
    { name: "Sports Field", icon: "sports", available: true },
    { name: "Computer Lab", icon: "computer", available: true },
    { name: "Auditorium", icon: "auditorium", available: true },
    { name: "Art Studio", icon: "art", available: true },
    { name: "Music Room", icon: "music", available: true },
    { name: "Cafeteria", icon: "cafeteria", available: true },
    { name: "Medical Bay", icon: "medical", available: true },
    { name: "Boarding House", icon: "boarding", available: false },
    { name: "Bus Service", icon: "bus", available: true },
  ],
  teacherProfiles: [
    {
      name: "Mrs. Adaeze Okonkwo",
      role: "Head Teacher / Principal",
      subject: "Administration",
      experience: "18 years",
      rating: 4.9,
      reviews: 45,
    },
    {
      name: "Mr. Emeka Nwosu",
      role: "Senior Teacher",
      subject: "Mathematics & Physics",
      experience: "12 years",
      rating: 4.8,
      reviews: 38,
    },
    {
      name: "Mrs. Funke Adeyemi",
      role: "Senior Teacher",
      subject: "English Language & Literature",
      experience: "10 years",
      rating: 4.7,
      reviews: 29,
    },
    {
      name: "Mr. Chidi Obi",
      role: "Teacher",
      subject: "Biology & Chemistry",
      experience: "7 years",
      rating: 4.6,
      reviews: 22,
    },
  ],
  recentReviews: [
    {
      id: 1,
      author: "Parent of JSS2 student",
      date: "February 2025",
      rating: 5,
      sentiment: "positive",
      text: "Absolutely fantastic school! The teachers are dedicated and my son has improved tremendously in mathematics. The facilities are top-notch and the environment is very safe.",
    },
    {
      id: 2,
      author: "Parent of Primary 4 student",
      date: "January 2025",
      rating: 4,
      sentiment: "positive",
      text: "Great school overall. My daughter loves going to school every day. The arts program is exceptional. Only minor issue is the traffic around pickup time.",
    },
    {
      id: 3,
      author: "Parent of SS1 student",
      date: "December 2024",
      rating: 5,
      sentiment: "positive",
      text: "The academic standard here is very high. My child was struggling before but the teachers here are patient and supportive. Highly recommend!",
    },
    {
      id: 4,
      author: "Parent of Primary 6 student",
      date: "November 2024",
      rating: 3,
      sentiment: "negative",
      text: "The school is good but the fees keep increasing every year without much explanation. Communication from admin could also be better.",
    },
  ],
  sentimentSummary: {
    positive: 89,
    negative: 11,
    total: 124,
  },
};

function StarRating({ rating, size = "md" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const sizeClass = size === "sm" ? "w-3 h-3" : size === "lg" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${sizeClass} ${star <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FacilityIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    lab: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    library: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    pool: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
    sports: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    computer: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    default: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
  };
  return <>{icons[icon] || icons.default}</>;
}

export default function SchoolDetailPage() {
  const school = schoolData;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 bg-slate-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav className="flex items-center gap-2 text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <span>/</span>
              <Link href="/schools" className="hover:text-blue-600">Schools</Link>
              <span>/</span>
              <span className="text-slate-900 font-medium">{school.name}</span>
            </nav>
          </div>
        </div>

        {/* School Header */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* School Logo Placeholder */}
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-200 rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg className="w-12 h-12 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{school.name}</h1>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${school.badgeColor}`}>
                    {school.badge}
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium">
                    {school.type}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <StarRating rating={school.rating} size="lg" />
                  <span className="text-lg font-bold text-slate-800">{school.rating}</span>
                  <span className="text-slate-400 text-sm">({school.reviews} reviews)</span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {school.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Est. {school.established}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {school.students.toLocaleString()} students · {school.teacherCount} teachers
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 w-full md:w-auto">
                <Link
                  href="/reviews"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm text-center transition-colors"
                >
                  Write a Review
                </Link>
                <Link
                  href="/assessment"
                  className="border border-blue-200 text-blue-600 hover:bg-blue-50 font-semibold px-5 py-2.5 rounded-xl text-sm text-center transition-colors"
                >
                  Check Suitability
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* About */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-3">About the School</h2>
                <p className="text-slate-600 leading-relaxed">{school.description}</p>
              </div>

              {/* Fee Structure */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Fee Structure</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left py-2 pr-4 text-slate-500 font-medium">Level</th>
                        <th className="text-right py-2 pr-4 text-slate-500 font-medium">Per Term</th>
                        <th className="text-right py-2 text-slate-500 font-medium">Per Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      {school.fees.map((fee, i) => (
                        <tr key={i} className="border-b border-slate-100 last:border-0">
                          <td className="py-3 pr-4 font-medium text-slate-800">{fee.level}</td>
                          <td className="py-3 pr-4 text-right text-slate-600">{fee.termFee}</td>
                          <td className="py-3 text-right font-semibold text-blue-600">{fee.annualFee}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-slate-400 mt-3">* Fees are subject to change. Contact the school for the most current information.</p>
              </div>

              {/* Facilities */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Facilities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {school.facilities.map((facility) => (
                    <div
                      key={facility.name}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border ${
                        facility.available
                          ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                          : "border-slate-100 bg-slate-50 text-slate-400"
                      }`}
                    >
                      <FacilityIcon icon={facility.icon} />
                      <span className="text-sm font-medium">{facility.name}</span>
                      {!facility.available && (
                        <span className="text-xs ml-auto">(N/A)</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Teacher Profiles */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Teacher Profiles</h2>
                <div className="space-y-4">
                  {school.teacherProfiles.map((teacher) => (
                    <div key={teacher.name} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-200 to-indigo-300 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-700 font-bold text-sm">
                          {teacher.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-slate-900 text-sm">{teacher.name}</h3>
                            <p className="text-xs text-slate-500">{teacher.role}</p>
                            <p className="text-xs text-blue-600 font-medium mt-0.5">{teacher.subject}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="flex items-center gap-1 justify-end">
                              <StarRating rating={teacher.rating} size="sm" />
                              <span className="text-xs font-semibold text-slate-700">{teacher.rating}</span>
                            </div>
                            <p className="text-xs text-slate-400">{teacher.reviews} reviews</p>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {teacher.experience} experience
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-900">Parent Reviews</h2>
                  <Link href="/reviews" className="text-sm text-blue-600 font-semibold hover:underline">
                    View all →
                  </Link>
                </div>

                {/* Sentiment Summary */}
                <div className="bg-slate-50 rounded-xl p-4 mb-5">
                  <p className="text-sm font-semibold text-slate-700 mb-2">AI Sentiment Analysis</p>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex-1 bg-slate-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${school.sentimentSummary.positive}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-emerald-600 w-12 text-right">
                      {school.sentimentSummary.positive}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                      Positive ({Math.round(school.sentimentSummary.total * school.sentimentSummary.positive / 100)} reviews)
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                      Negative ({Math.round(school.sentimentSummary.total * school.sentimentSummary.negative / 100)} reviews)
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {school.recentReviews.map((review) => (
                    <div key={review.id} className="border border-slate-100 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold text-slate-800 text-sm">{review.author}</p>
                          <p className="text-xs text-slate-400">{review.date}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              review.sentiment === "positive"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {review.sentiment === "positive" ? "✓ Positive" : "✗ Negative"}
                          </span>
                        </div>
                      </div>
                      <StarRating rating={review.rating} />
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Contact Information</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-slate-600">{school.phone}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-slate-600">{school.email}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                    <span className="text-blue-600">{school.website}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-slate-600">{school.location}</span>
                  </div>
                </div>
                <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors">
                  Get Directions
                </button>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Rating", value: `${school.rating}/5`, color: "text-amber-600" },
                    { label: "Reviews", value: school.reviews.toString(), color: "text-blue-600" },
                    { label: "Students", value: school.students.toLocaleString(), color: "text-emerald-600" },
                    { label: "Teachers", value: school.teacherCount.toString(), color: "text-violet-600" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-slate-50 rounded-xl p-3 text-center">
                      <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assessment CTA */}
              <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-2xl p-5 text-white">
                <h3 className="font-bold mb-2">Is This School Right for Your Child?</h3>
                <p className="text-violet-100 text-sm mb-4 leading-relaxed">
                  Take our free student assessment to see if this school matches your child&apos;s academic level.
                </p>
                <Link
                  href="/assessment"
                  className="block bg-white text-violet-600 hover:bg-violet-50 font-semibold py-2.5 rounded-xl text-sm text-center transition-colors"
                >
                  Start Assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
