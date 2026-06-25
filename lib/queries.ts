// ─── INSIGHTS ───────────────────────────────────────────────
export const ALL_INSIGHTS_QUERY = `
  *[_type == "insight"] | order(publishedAt desc) {
    _id,
    title,
    "id": slug.current,
    category,
    "date": coalesce(
      select(
        dateTime(publishedAt) != null => publishedAt
      ),
      _createdAt
    ),
    summary,
    readTime,
    featured,
    "image": image.asset->url
  }
`;

export const INSIGHT_BY_SLUG_QUERY = `
  *[_type == "insight" && slug.current == $slug][0] {
    _id,
    title,
    "id": slug.current,
    category,
    "date": publishedAt,
    summary,
    readTime,
    featured,
    "image": image.asset->url,
    body
  }
`;

export const FEATURED_INSIGHTS_QUERY = `
  *[_type == "insight" && featured == true] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "id": slug.current,
    category,
    "date": publishedAt,
    summary,
    readTime,
    "image": image.asset->url
  }
`;

// ─── CASE STUDIES ────────────────────────────────────────────
export const ALL_CASE_STUDIES_QUERY = `
  *[_type == "caseStudy"] | order(_createdAt desc) {
    _id,
    title,
    "id": slug.current,
    industry,
    challenge,
    solution,
    implementation,
    results,
    metrics,
    "image": image.asset->url
  }
`;

export const CASE_STUDY_BY_SLUG_QUERY = `
  *[_type == "caseStudy" && slug.current == $slug][0] {
    _id,
    title,
    "id": slug.current,
    industry,
    challenge,
    solution,
    implementation,
    results,
    metrics,
    "image": image.asset->url
  }
`;

// ─── LEADERS ─────────────────────────────────────────────────
export const ALL_LEADERS_QUERY = `
  *[_type == "leader"] | order(order asc) {
    _id,
    name,
    title,
    bio,
    expertise,
    experience,
    initials,
    "photo": photo.asset->url
  }
`;

// ─── INDUSTRIES ──────────────────────────────────────────────
export const ALL_INDUSTRIES_QUERY = `
  *[_type == "industry"] | order(order asc) {
    _id,
    name,
    "id": slug.current,
    overview,
    challenges,
    approach,
    "image": image.asset->url
  }
`;

// ─── CAPABILITIES ────────────────────────────────────────────
export const ALL_CAPABILITIES_QUERY = `
  *[_type == "capability"] | order(order asc) {
    _id,
    name,
    "id": slug.current,
    description,
    benefits
  }
`;