import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const featuredSchools = [
  {
    id: "1",
    name: "Greenfield Academy",
    type: "Private",
    rating: 4.8,
    reviews: 124,
    location: "Lekki, Lagos",
    fee: "₦450,000/term",
    badge: "Top Rated",
    badgeColor: "bg-amber-100 text-amber-700",
    tags: ["Science Focus", "Sports", "Arts"],
  },
  {
    id: "2",
    name: "Sunrise International School",
    type: "International",
    rating: 4.6,
    reviews: 89,
    location: "Victoria Island, Lagos",
    fee: "₦680,000/term",
    badge: "International",
    badgeColor: "bg-blue-100 text-blue-700",
    tags: ["IB Curriculum", "Tech Lab", "Music"],
  },
  {
    id: "3",
    name: "Heritage Model School",
    type: "Government",
    rating: 4.3,
    reviews: 201,
    location: "Ikeja, Lagos",
    fee: "₦85,000/term",
    badge: "Best Value",
    badgeColor: "bg-green-100 text-green-700",
    tags: ["STEM", "Library", "Debate Club"],
  },
];

const stats = [
  { value: "2,400+", label: "Schools Listed" },
  { value: "18,000+", label: "Parent Reviews" },
  { value: "95%", label: "Satisfaction Rate" },
  { value: "50+", label: "Cities Covered" },
];

const features = [
  {
    icon: "location",
    title: "Location-Based Search",
    description:
      "Enter your address and instantly discover the highest-rated schools in your neighborhood, sorted by distance and rating.",
    href: "/schools",
    cta: "Search Schools",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    icon: "review",
    title: "Smart Review System",
    description:
      "Read authentic parent reviews powered by AI sentiment analysis. Reviews are automatically categorized as positive or negative for quick insights.",
    href: "/reviews",
    cta: "Read Reviews",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: "assessment",
    title: "Student Assessment",
    description:
      "Take our secure, anti-cheating assessment to evaluate your child's academic level. Get personalized school recommendations based on results.",
    href: "/assessment",
    cta: "Start Assessment",
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-sm font-semibold text-slate-700 ml-1">{rating}</span>
    </div>
  );
}

function FeatureIcon({ type, className }: { type: string; className: string }) {
  if (type === "location") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    );
  }
  if (type === "review") {
    return (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    );
  }
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                2,400+ schools across Nigeria
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Find the Perfect School
                <span className="block text-blue-200">for Your Child</span>
              </h1>
              <p className="text-lg md:text-xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
                Discover top-rated schools near you, read verified parent reviews, and get personalized recommendations based on your child&apos;s assessment results.
              </p>

              {/* Search Bar */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="flex-1 relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Enter your location..."
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
                  />
                </div>
                <Link
                  href="/schools"
                  className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors text-sm whitespace-nowrap"
                >
                  Search Schools
                </Link>
              </div>

              <p className="text-blue-200 text-sm mt-4">
                Popular: <span className="text-white">Lagos</span> · <span className="text-white">Abuja</span> · <span className="text-white">Port Harcourt</span> · <span className="text-white">Ibadan</span>
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Everything You Need to Choose Wisely
              </h2>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                Our platform gives you the tools to make a confident, informed decision about your child&apos;s education.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className={`bg-white rounded-2xl p-6 border ${feature.border} shadow-sm hover:shadow-md transition-shadow`}
                >
                  <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <FeatureIcon type={feature.icon} className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-4">{feature.description}</p>
                  <Link
                    href={feature.href}
                    className={`inline-flex items-center gap-1 text-sm font-semibold ${feature.color} hover:underline`}
                  >
                    {feature.cta}
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Schools */}
        <section className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Top-Rated Schools</h2>
                <p className="text-slate-500">Highly recommended by parents in your area</p>
              </div>
              <Link
                href="/schools"
                className="hidden sm:inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline text-sm"
              >
                View all schools
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredSchools.map((school) => (
                <Link
                  key={school.id}
                  href={`/schools/${school.id}`}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  {/* School image placeholder */}
                  <div className="h-40 bg-gradient-to-br from-blue-100 to-indigo-100 relative flex items-center justify-center">
                    <svg className="w-16 h-16 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                    <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${school.badgeColor}`}>
                      {school.badge}
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                          {school.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{school.type} School</p>
                      </div>
                    </div>

                    <StarRating rating={school.rating} />
                    <p className="text-xs text-slate-400 mt-1">{school.reviews} reviews</p>

                    <div className="flex items-center gap-1 mt-3 text-sm text-slate-500">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {school.location}
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                      <span className="text-sm font-semibold text-slate-700">{school.fee}</span>
                      <div className="flex gap-1 flex-wrap justify-end">
                        {school.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center mt-8 sm:hidden">
              <Link
                href="/schools"
                className="inline-flex items-center gap-1 text-blue-600 font-semibold hover:underline"
              >
                View all schools
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 md:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How It Works</h2>
              <p className="text-slate-500 text-lg">Find the right school in 3 simple steps</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Search by Location",
                  desc: "Enter your city or neighborhood to see all schools near you, ranked by parent ratings.",
                  color: "bg-blue-600",
                },
                {
                  step: "02",
                  title: "Compare & Review",
                  desc: "Explore detailed school profiles — fees, facilities, teacher info — and read AI-analyzed parent reviews.",
                  color: "bg-emerald-600",
                },
                {
                  step: "03",
                  title: "Get Recommendations",
                  desc: "Take the student assessment and receive personalized school recommendations matched to your child's level.",
                  color: "bg-violet-600",
                },
              ].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center">
                  <div className={`w-14 h-14 ${item.color} text-white rounded-2xl flex items-center justify-center text-xl font-bold mb-4`}>
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find the Best School?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of parents who have already found the perfect school for their children using SchoolFinder.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/schools"
                className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3.5 rounded-xl transition-colors"
              >
                Find Schools Near Me
              </Link>
              <Link
                href="/assessment"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"
              >
                Take Assessment
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
