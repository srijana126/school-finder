"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const allSchools = [
  {
    id: "1",
    name: "Greenfield Academy",
    type: "Private",
    rating: 4.8,
    reviews: 124,
    location: "Lekki, Lagos",
    distance: "1.2 km",
    fee: "₦450,000/term",
    badge: "Top Rated",
    badgeColor: "bg-amber-100 text-amber-700",
    tags: ["Science Focus", "Sports", "Arts"],
    facilities: ["Library", "Lab", "Pool"],
    established: 2005,
  },
  {
    id: "2",
    name: "Sunrise International School",
    type: "International",
    rating: 4.6,
    reviews: 89,
    location: "Victoria Island, Lagos",
    distance: "3.5 km",
    fee: "₦680,000/term",
    badge: "International",
    badgeColor: "bg-blue-100 text-blue-700",
    tags: ["IB Curriculum", "Tech Lab", "Music"],
    facilities: ["Library", "Lab", "Auditorium"],
    established: 1998,
  },
  {
    id: "3",
    name: "Heritage Model School",
    type: "Government",
    rating: 4.3,
    reviews: 201,
    location: "Ikeja, Lagos",
    distance: "5.1 km",
    fee: "₦85,000/term",
    badge: "Best Value",
    badgeColor: "bg-green-100 text-green-700",
    tags: ["STEM", "Library", "Debate Club"],
    facilities: ["Library", "Sports Field"],
    established: 1985,
  },
  {
    id: "4",
    name: "Bright Minds Academy",
    type: "Private",
    rating: 4.5,
    reviews: 67,
    location: "Surulere, Lagos",
    distance: "6.8 km",
    fee: "₦320,000/term",
    badge: "Rising Star",
    badgeColor: "bg-purple-100 text-purple-700",
    tags: ["Arts", "Music", "Drama"],
    facilities: ["Library", "Art Studio", "Music Room"],
    established: 2012,
  },
  {
    id: "5",
    name: "Excel Preparatory School",
    type: "Private",
    rating: 4.2,
    reviews: 145,
    location: "Yaba, Lagos",
    distance: "7.3 km",
    fee: "₦280,000/term",
    badge: null,
    badgeColor: "",
    tags: ["STEM", "Sports", "Coding"],
    facilities: ["Lab", "Sports Field", "Computer Lab"],
    established: 2008,
  },
  {
    id: "6",
    name: "Crown Heights School",
    type: "Private",
    rating: 4.7,
    reviews: 93,
    location: "Ajah, Lagos",
    distance: "8.9 km",
    fee: "₦510,000/term",
    badge: "Highly Rated",
    badgeColor: "bg-rose-100 text-rose-700",
    tags: ["Science Focus", "Tech Lab", "Sports"],
    facilities: ["Library", "Lab", "Pool", "Auditorium"],
    established: 2003,
  },
];

const schoolTypes = ["All", "Private", "Government", "International"];
const sortOptions = [
  { value: "rating", label: "Highest Rated" },
  { value: "distance", label: "Nearest First" },
  { value: "fee_low", label: "Lowest Fee" },
  { value: "fee_high", label: "Highest Fee" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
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

export default function SchoolsPage() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [sortBy, setSortBy] = useState("rating");
  const [locationInput, setLocationInput] = useState("");

  const filtered = allSchools
    .filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.location.toLowerCase().includes(search.toLowerCase());
      const matchesType = selectedType === "All" || s.type === selectedType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "distance") return parseFloat(a.distance) - parseFloat(b.distance);
      if (sortBy === "fee_low") return parseInt(a.fee.replace(/\D/g, "")) - parseInt(b.fee.replace(/\D/g, ""));
      if (sortBy === "fee_high") return parseInt(b.fee.replace(/\D/g, "")) - parseInt(a.fee.replace(/\D/g, ""));
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Find Schools Near You</h1>
            <p className="text-blue-100 mb-6">Discover and compare the best schools in your area</p>

            {/* Location Search */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="flex-1 relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Enter your location (e.g. Lekki, Lagos)"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
                />
              </div>
              <button className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors text-sm flex items-center gap-2 justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search
              </button>
              <button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium px-4 py-3 rounded-xl transition-colors text-sm flex items-center gap-2 justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Use My Location
              </button>
            </div>
          </div>
        </section>

        <section className="py-8 bg-slate-50 min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search by name or location..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Type Filter */}
              <div className="flex gap-2 flex-wrap">
                {schoolTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      selectedType === type
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-slate-200 text-slate-600 hover:border-blue-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 border border-slate-200 rounded-lg bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Results count */}
            <p className="text-sm text-slate-500 mb-4">
              Showing <span className="font-semibold text-slate-700">{filtered.length}</span> schools
            </p>

            {/* School Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((school) => (
                <Link
                  key={school.id}
                  href={`/schools/${school.id}`}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  {/* Image placeholder */}
                  <div className="h-36 bg-gradient-to-br from-blue-50 to-indigo-100 relative flex items-center justify-center">
                    <svg className="w-14 h-14 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                    {school.badge && (
                      <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${school.badgeColor}`}>
                        {school.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 text-xs bg-white/80 backdrop-blur-sm text-slate-600 px-2 py-0.5 rounded-full font-medium">
                      {school.type}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-1">
                      {school.name}
                    </h3>

                    <StarRating rating={school.rating} />
                    <p className="text-xs text-slate-400 mt-0.5">{school.reviews} parent reviews</p>

                    <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {school.location}
                      </span>
                      <span className="flex items-center gap-1 text-blue-500">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                        {school.distance}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-3">
                      {school.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      <span className="text-sm font-bold text-slate-800">{school.fee}</span>
                      <span className="text-xs text-blue-600 font-semibold group-hover:underline">
                        View Details →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-16">
                <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="text-lg font-semibold text-slate-700 mb-2">No schools found</h3>
                <p className="text-slate-400 text-sm">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
