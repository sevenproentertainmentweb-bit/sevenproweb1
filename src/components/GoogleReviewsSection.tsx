import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  GOOGLE_BUSINESS_PROFILE,
  GOOGLE_REVIEW_TOPICS,
  GOOGLE_REVIEWS,
  type GoogleReview,
  type ReviewTopic,
} from '../data/googleReviews';

const INITIAL_VISIBLE_COUNT = 6;

const AVATAR_PALETTE = [
  'bg-[#1A73E8] text-white',
  'bg-[#00897B] text-white',
  'bg-[#E37400] text-white',
  'bg-[#7B1FA2] text-white',
  'bg-[#C5221F] text-white',
  'bg-[#188038] text-white',
  'bg-[#3949AB] text-white',
  'bg-[#8E24AA] text-white',
];

function getInitials(name: string): string {
  const cleaned = name.replace(/^[0-9_]+/, '').trim();
  if (!cleaned) return name.slice(0, 1).toUpperCase();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function getAvatarTone(author: string): string {
  let hash = 0;
  for (let i = 0; i < author.length; i += 1) {
    hash = (hash * 31 + author.charCodeAt(i)) | 0;
  }
  return AVATAR_PALETTE[Math.abs(hash) % AVATAR_PALETTE.length];
}

function formatReviewerStats(review: GoogleReview): string {
  const parts: string[] = [];
  if (review.isLocalGuide) parts.push('Local Guide');
  if (typeof review.reviewCount === 'number') {
    parts.push(`${review.reviewCount} ${review.reviewCount === 1 ? 'review' : 'reviews'}`);
  }
  if (typeof review.photoCount === 'number') {
    parts.push(`${review.photoCount} ${review.photoCount === 1 ? 'photo' : 'photos'}`);
  }
  return parts.join(' · ');
}

const GoogleGLogo: React.FC<{ className?: string }> = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

const GoogleWordmark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span className={`inline-flex items-baseline font-display font-semibold tracking-tight ${className}`} aria-label="Google">
    <span className="text-[#4285F4]">G</span>
    <span className="text-[#EA4335]">o</span>
    <span className="text-[#FBBC05]">o</span>
    <span className="text-[#4285F4]">g</span>
    <span className="text-[#34A853]">l</span>
    <span className="text-[#EA4335]">e</span>
  </span>
);

const GoogleStar: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 20 20" fill="#FBBC04" aria-hidden="true" className={className}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.175 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
  </svg>
);

const LocalGuideBadge: React.FC = () => (
  <span
    title="Google Local Guide"
    className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F29900] ring-2 ring-white"
  >
    <svg viewBox="0 0 16 16" fill="#FFFFFF" aria-hidden="true" className="h-2.5 w-2.5">
      <path d="M8 1.5l1.6 4.4 4.4 1.6-4.4 1.6L8 13.5 6.4 9.1 2 7.5l4.4-1.6L8 1.5z" />
    </svg>
  </span>
);

export const GoogleReviewsSection: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<ReviewTopic>('all');
  const [showAll, setShowAll] = useState(false);
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});

  const filteredReviews = useMemo(() => {
    if (selectedTopic === 'all') return GOOGLE_REVIEWS;
    return GOOGLE_REVIEWS.filter((review) => review.topics.includes(selectedTopic));
  }, [selectedTopic]);

  const visibleReviews = useMemo(() => {
    if (showAll || selectedTopic !== 'all') return filteredReviews;
    return filteredReviews.slice(0, INITIAL_VISIBLE_COUNT);
  }, [filteredReviews, showAll, selectedTopic]);

  const handleSelectTopic = (topic: ReviewTopic) => {
    setSelectedTopic(topic);
    if (topic !== 'all') {
      setShowAll(true);
    }
  };

  const toggleOwnerReply = (id: string) => {
    setExpandedReplies((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-label="Google Business Profile Reviews"
      className="bg-[#F8F9FA] text-[#202124] border-t border-[#DADCE0] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-16">
        {/* Official Google Business Profile Summary Card */}
        <div className="bg-white border border-[#DADCE0] rounded-2xl p-6 sm:p-8 shadow-[0_1px_2px_rgba(60,64,67,0.08)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E8EAED]">
                <GoogleGLogo className="h-8 w-8" />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                  <GoogleWordmark className="text-lg" />
                  <span className="font-medium text-[#5F6368]">Business Profile</span>
                  <span aria-hidden="true" className="text-[#BDC1C6]">
                    ·
                  </span>
                  <span className="text-[#5F6368]">{GOOGLE_BUSINESS_PROFILE.category}</span>
                </div>

                <h2 className="mt-1 font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#202124]">
                  {GOOGLE_BUSINESS_PROFILE.businessName}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-display tabular-nums text-xl font-semibold text-[#202124]">
                    {GOOGLE_BUSINESS_PROFILE.rating}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="Rated 5.0 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <GoogleStar key={index} className="h-4 w-4" />
                    ))}
                  </div>
                  <span className="text-sm text-[#5F6368] tabular-nums">
                    ({GOOGLE_BUSINESS_PROFILE.totalReviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={GOOGLE_BUSINESS_PROFILE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1A73E8] hover:bg-[#1765CC] px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:ring-offset-2"
              >
                <span>View on Google</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive Google Review Topic Filters */}
          <div className="mt-6 pt-5 border-t border-[#E8EAED] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter Google reviews by topic"
            >
              {GOOGLE_REVIEW_TOPICS.map((topic) => {
                const isActive = selectedTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] ${
                      isActive
                        ? 'bg-[#E8F0FE] border-[#D2E3FC] text-[#1967D2]'
                        : 'bg-white border-[#DADCE0] text-[#3C4043] hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <span>{topic.label}</span>
                    <span
                      className={`tabular-nums text-xs ${
                        isActive ? 'text-[#1967D2]' : 'text-[#5F6368]'
                      }`}
                    >
                      {topic.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#5F6368] tabular-nums">
              Showing {visibleReviews.length} of {filteredReviews.length} verified reviews
            </p>
          </div>
        </div>

        {/* Official Google Review Cards Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleReviews.map((review) => {
            const reviewerStats = formatReviewerStats(review);
            const isLongReply = review.ownerReply.text.length > 140;
            const isReplyExpanded = Boolean(expandedReplies[review.id]);
            const displayedReply =
              isLongReply && !isReplyExpanded
                ? `${review.ownerReply.text.slice(0, 140).trimEnd()}...`
                : review.ownerReply.text;

            return (
              <article
                key={review.id}
                className="bg-white border border-[#DADCE0] rounded-xl p-5 flex flex-col justify-between transition-colors hover:border-[#BDC1C6]"
              >
                <div>
                  {/* Reviewer Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${getAvatarTone(
                          review.author
                        )}`}
                      >
                        <span>{getInitials(review.author)}</span>
                        {review.isLocalGuide && <LocalGuideBadge />}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[14px] font-medium text-[#202124] truncate">
                          {review.author}
                        </h3>
                        {reviewerStats && (
                          <p className="text-[12px] text-[#5F6368] tabular-nums truncate">
                            {reviewerStats}
                          </p>
                        )}
                      </div>
                    </div>

                    <GoogleGLogo className="h-4 w-4 shrink-0 mt-0.5" />
                  </div>

                  {/* Star Rating + Timestamp */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <GoogleStar key={idx} className="h-3.5 w-3.5" />
                      ))}
                    </div>
                    <span className="text-[12px] text-[#5F6368]">{review.date}</span>
                  </div>

                  {/* Review Body */}
                  {review.text ? (
                    <p className="mt-3 text-[14px] leading-[1.6] text-[#202124]">
                      {review.text}
                    </p>
                  ) : (
                    <p className="mt-3 text-[13px] italic text-[#5F6368]">
                      Rated 5.0 out of 5 stars on Google
                    </p>
                  )}

                  {/* Unboxed Photo / Reaction Metadata */}
                  {(review.attachedMediaLabel || review.reaction) && (
                    <p className="mt-2.5 text-[12px] text-[#5F6368] tabular-nums">
                      {[review.attachedMediaLabel, review.reaction].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>

                {/* Official Owner Response */}
                <div className="mt-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-lg p-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                    <p className="text-[12px] font-medium text-[#202124]">
                      Sevenpro Entertainment (owner)
                    </p>
                    <span className="text-[11px] text-[#5F6368]">{review.ownerReply.date}</span>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-[13px] leading-[1.55] text-[#3C4043]">
                    {displayedReply}
                  </p>
                  {isLongReply && (
                    <button
                      type="button"
                      onClick={() => toggleOwnerReply(review.id)}
                      className="mt-1.5 text-[12px] font-medium text-[#1A73E8] hover:underline cursor-pointer"
                    >
                      {isReplyExpanded ? 'Show less' : 'Read more'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Expand / Collapse All 40 Reviews */}
        {selectedTopic === 'all' && GOOGLE_REVIEWS.length > INITIAL_VISIBLE_COUNT && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#DADCE0] hover:bg-[#F1F3F4] px-6 py-2.5 text-sm font-medium text-[#1A73E8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8]"
            >
              {showAll ? (
                <>
                  <span>Show fewer reviews</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Show all {GOOGLE_REVIEWS.length} Google reviews</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
