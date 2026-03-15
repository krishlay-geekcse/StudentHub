import { COLLEGES, DEMO_SERVICES, SERVICE_CATEGORIES, getCollegeById } from '../constants/serviceData';

const CATEGORY_PATTERNS = [
  { id: 'pg', aliases: ['pg', 'paying guest', 'accommodation', 'stay', 'room'] },
  { id: 'pg', aliases: ['hostel', 'hostels'], tag: 'hostel' },
  { id: 'mess', aliases: ['mess', 'tiffin', 'meal', 'meals', 'thali'] },
  { id: 'restaurant', aliases: ['restaurant', 'restaurants', 'food place', 'eatery', 'dhaba'] },
  { id: 'cafe', aliases: ['cafe', 'cafes', 'coffee', 'study cafe'] },
  { id: 'laundry', aliases: ['laundry', 'dry clean', 'dry cleaning', 'washing', 'ironing'] },
  { id: 'medical', aliases: ['medical', 'medical store', 'pharmacy', 'chemist', 'medicine'] },
  { id: 'stationery', aliases: ['stationery', 'books', 'book shop', 'printing', 'photocopy', 'xerox'] },
  { id: 'grocery', aliases: ['grocery', 'groceries', 'kirana', 'daily essentials', 'daily needs'] },
];

const GENERAL_HELP_PATTERNS = [
  'best areas',
  'cheap food',
  'essential services',
  'study spots',
  'new city',
  'new student',
  'first year',
];

const INTENT_PATTERNS = {
  contact: ['contact', 'phone', 'number', 'call', 'whatsapp', 'reach'],
  hours: ['open', 'close', 'timing', 'timings', 'hours', 'when'],
  cheapest: ['cheap', 'cheapest', 'budget', 'low cost', 'affordable'],
  topRated: ['best', 'top rated', 'high rating', 'highest rated'],
  nearest: ['nearby', 'nearest', 'closest', 'near me'],
  categories: ['what services', 'available services', 'categories', 'what can you find'],
};

const DAY_LABELS = {
  monday: 'Mon',
  tuesday: 'Tue',
  wednesday: 'Wed',
  thursday: 'Thu',
  friday: 'Fri',
  saturday: 'Sat',
  sunday: 'Sun',
};

function toNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(String(value).replace(/[^\d.]/g, ''));
  return Number.isFinite(n) ? n : null;
}

function normalize(text) {
  return String(text || '').toLowerCase().trim();
}

function getPriceValue(service) {
  if (service.monthlyRent) return service.monthlyRent;
  if (service.foodCost) return service.foodCost;
  if (service.priceRange?.min && service.priceRange?.max) {
    return (service.priceRange.min + service.priceRange.max) / 2;
  }
  return service.priceRange?.max || service.priceRange?.min || null;
}

function formatPrice(service) {
  if (service.monthlyRent) return `Rs ${service.monthlyRent}/month`;
  if (service.foodCost) return `Rs ${service.foodCost}/month`;
  if (service.priceRange?.min && service.priceRange?.max) {
    return `Rs ${service.priceRange.min} - Rs ${service.priceRange.max}`;
  }
  if (service.priceRange?.max) return `Up to Rs ${service.priceRange.max}`;
  return 'Contact for price';
}

function formatDistance(service) {
  if (typeof service.distance === 'number') return `${service.distance}m`;
  return 'Distance not available';
}

function categoryName(categoryId, serviceName) {
  if (categoryId === 'pg' && /hostel/i.test(serviceName || '')) return 'Hostel';
  const match = SERVICE_CATEGORIES.find((c) => c.id === categoryId);
  return match ? match.name : categoryId;
}

function formatOpeningHours(openingHours) {
  if (!openingHours?.open || !openingHours?.close) return 'Timing not available';
  if (openingHours.open === '00:00' && openingHours.close === '23:59') return 'Open 24 Hours';
  const dayCount = Array.isArray(openingHours.days) ? openingHours.days.length : 0;
  if (dayCount === 7) return `${openingHours.open} - ${openingHours.close} (Daily)`;
  if (dayCount > 0) {
    const dayList = openingHours.days.map((d) => DAY_LABELS[d] || d.slice(0, 3)).join(', ');
    return `${openingHours.open} - ${openingHours.close} (${dayList})`;
  }
  return `${openingHours.open} - ${openingHours.close}`;
}

function findCategory(query) {
  const q = normalize(query);
  for (const pattern of CATEGORY_PATTERNS) {
    if (pattern.aliases.some((alias) => q.includes(alias))) {
      return { categoryId: pattern.id, tag: pattern.tag || null };
    }
  }
  return { categoryId: null, tag: null };
}

function findLocation(query) {
  const q = normalize(query);

  const college = COLLEGES.find((c) => {
    const longName = normalize(c.name);
    const shortName = normalize(c.shortName);
    return q.includes(shortName) || q.includes(longName);
  });

  if (college) {
    return {
      collegeId: college.id,
      collegeName: college.shortName,
      city: college.city,
      state: college.state,
    };
  }

  const cityCollege = COLLEGES.find((c) => q.includes(normalize(c.city)));
  if (cityCollege) {
    return {
      collegeId: null,
      collegeName: null,
      city: cityCollege.city,
      state: cityCollege.state,
    };
  }

  const stateCollege = COLLEGES.find((c) => q.includes(normalize(c.state)));
  if (stateCollege) {
    return {
      collegeId: null,
      collegeName: null,
      city: null,
      state: stateCollege.state,
    };
  }

  return { collegeId: null, collegeName: null, city: null, state: null };
}

function parseFilters(query) {
  const q = normalize(query);

  const underMatch = q.match(/(?:under|below|less than|upto|up to)\s*(?:rs|inr)?\.?\s*(\d{2,6})/i);
  const aboveMatch = q.match(/(?:above|more than|greater than)\s*(?:rs|inr)?\.?\s*(\d{2,6})/i);
  const betweenMatch = q.match(/(?:between)\s*(?:rs|inr)?\.?\s*(\d{2,6})\s*(?:and|to)\s*(?:rs|inr)?\.?\s*(\d{2,6})/i);
  const ratingMatch = q.match(/(?:rating|rated|above|at least|minimum)\s*(\d(?:\.\d)?)/i);
  const distanceMatch = q.match(/(?:within|under|less than)\s*(\d{1,5})\s*(km|m|meter|meters)/i);

  let budgetMin = null;
  let budgetMax = null;

  if (betweenMatch) {
    budgetMin = toNumber(betweenMatch[1]);
    budgetMax = toNumber(betweenMatch[2]);
  } else {
    if (underMatch) budgetMax = toNumber(underMatch[1]);
    if (aboveMatch) budgetMin = toNumber(aboveMatch[1]);
  }

  let distanceMax = null;
  if (distanceMatch) {
    const raw = toNumber(distanceMatch[1]);
    if (raw) {
      const unit = distanceMatch[2].toLowerCase();
      distanceMax = unit === 'km' ? raw * 1000 : raw;
    }
  }

  return {
    budgetMin,
    budgetMax,
    minRating: ratingMatch ? toNumber(ratingMatch[1]) : null,
    distanceMax,
  };
}

function isGeneralStudentLifeQuery(query) {
  const q = normalize(query);
  return GENERAL_HELP_PATTERNS.some((pattern) => q.includes(pattern));
}

function detectIntent(query) {
  const q = normalize(query);
  if (!q) return 'recommend';

  const orderedIntents = ['categories', 'hours', 'contact', 'cheapest', 'topRated', 'nearest'];
  for (const intent of orderedIntents) {
    if (INTENT_PATTERNS[intent].some((token) => q.includes(token))) {
      return intent;
    }
  }

  return 'recommend';
}

function getUserServices() {
  if (typeof window === 'undefined') return [];
  try {
    const data = JSON.parse(localStorage.getItem('user_services') || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function normalizeService(service) {
  return {
    ...service,
    facilities: Array.isArray(service.facilities) ? service.facilities : [],
    rating: service.rating ?? 0,
    reviewCount: service.reviewCount ?? 0,
  };
}

function getAllServices() {
  return [...DEMO_SERVICES, ...getUserServices()].map(normalizeService);
}

function serviceMatchesLocation(service, location) {
  if (location.collegeId) return service.collegeNearby === location.collegeId;
  if (location.city) return normalize(service.city) === normalize(location.city);
  if (location.state) {
    const college = getCollegeById(service.collegeNearby);
    return normalize(college?.state) === normalize(location.state);
  }
  return true;
}

function serviceMatchesCategory(service, categoryId, categoryTag) {
  if (!categoryId) return true;
  if (service.category !== categoryId) return false;
  if (categoryTag === 'hostel') {
    const text = `${service.name} ${service.description}`.toLowerCase();
    return text.includes('hostel');
  }
  return true;
}

function serviceMatchesText(service, query) {
  const q = normalize(query);
  if (!q) return true;

  const haystack = [
    service.name,
    service.description,
    service.address,
    service.city,
    service.contactName,
    service.category,
    service.facilities.join(' '),
    getCollegeById(service.collegeNearby)?.name,
    getCollegeById(service.collegeNearby)?.shortName,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return q.split(/\s+/).every((token) => token.length < 3 || haystack.includes(token));
}

function applyFilters(services, filters) {
  return services.filter((service) => {
    const price = getPriceValue(service);
    const rating = Number(service.rating || 0);
    const distance = Number(service.distance || Number.MAX_SAFE_INTEGER);

    if (filters.budgetMin !== null && (price === null || price < filters.budgetMin)) return false;
    if (filters.budgetMax !== null && (price === null || price > filters.budgetMax)) return false;
    if (filters.minRating !== null && rating < filters.minRating) return false;
    if (filters.distanceMax !== null && distance > filters.distanceMax) return false;
    return true;
  });
}

function rankServices(services, intent) {
  return [...services].sort((a, b) => {
    const priceA = getPriceValue(a) || Number.MAX_SAFE_INTEGER;
    const priceB = getPriceValue(b) || Number.MAX_SAFE_INTEGER;
    const ratingA = Number(a.rating || 0);
    const ratingB = Number(b.rating || 0);
    const distanceA = Number(a.distance || Number.MAX_SAFE_INTEGER);
    const distanceB = Number(b.distance || Number.MAX_SAFE_INTEGER);

    if (intent === 'cheapest') {
      if (priceA !== priceB) return priceA - priceB;
      if (ratingA !== ratingB) return ratingB - ratingA;
      return distanceA - distanceB;
    }

    if (intent === 'nearest') {
      if (distanceA !== distanceB) return distanceA - distanceB;
      if (ratingA !== ratingB) return ratingB - ratingA;
      return priceA - priceB;
    }

    if (intent === 'topRated') {
      if (ratingA !== ratingB) return ratingB - ratingA;
      if (distanceA !== distanceB) return distanceA - distanceB;
      return priceA - priceB;
    }

    if (ratingA !== ratingB) return ratingB - ratingA;
    if (distanceA !== distanceB) return distanceA - distanceB;
    return priceA - priceB;
  });
}

function toCard(service) {
  const college = getCollegeById(service.collegeNearby);
  return {
    id: service.id,
    serviceName: service.name,
    category: categoryName(service.category, service.name),
    price: formatPrice(service),
    distanceFromCollege: formatDistance(service),
    rating: service.rating ?? 'N/A',
    shortDescription: service.description,
    contactInformation: [service.contactName, service.phone, service.email].filter(Boolean).join(' | ') || 'Contact not available',
    contactName: service.contactName || 'N/A',
    phone: service.phone || 'N/A',
    email: service.email || null,
    address: service.address || 'Address not available',
    city: service.city || 'N/A',
    nearbyCollege: college?.shortName || 'N/A',
    openingHours: formatOpeningHours(service.openingHours),
    facilities: service.facilities || [],
    isVerified: Boolean(service.isVerified),
  };
}

function buildHeading(parsed) {
  if (parsed.intent === 'categories') return 'StudentHub service categories';
  if (parsed.categoryId && parsed.location.collegeName) {
    return `Recommended ${parsed.categoryLabel} near ${parsed.location.collegeName}`;
  }
  if (parsed.categoryId && parsed.location.city) {
    return `Recommended ${parsed.categoryLabel} in ${parsed.location.city}`;
  }
  if (parsed.categoryId) {
    return `Recommended ${parsed.categoryLabel}`;
  }
  if (parsed.location.collegeName) {
    return `Top student services near ${parsed.location.collegeName}`;
  }
  if (parsed.location.city) {
    return `Top student services in ${parsed.location.city}`;
  }
  return 'Recommended services for students';
}

function buildSummary(parsed, recommendations, totalScope, fallbackUsed) {
  if (parsed.intent === 'categories') {
    return 'I can help with PG/Hostel, Restaurants, Mess, Laundry, Medical, Stationery, Cafes, and Grocery around colleges.';
  }

  if (recommendations.length === 0) {
    return 'No exact services matched your request in the current database. Try a broader location, higher budget range, or fewer filters.';
  }

  const intentLead = {
    contact: 'Here are services with clear contact details.',
    hours: 'Here are services with timing information.',
    cheapest: 'Here are the most budget-friendly options.',
    topRated: 'Here are the highest-rated options.',
    nearest: 'Here are the nearest options.',
    recommend: 'Here are the best matches for your query.',
  };

  const lead = intentLead[parsed.intent] || intentLead.recommend;
  const fallbackLine = fallbackUsed ? 'Exact filters were strict, so I included the closest alternatives.' : '';
  return `${lead} Searched ${totalScope} services and found ${recommendations.length} strong matches. ${fallbackLine}`.trim();
}

function getFollowUps(parsed) {
  const locationText = parsed.location.collegeName || parsed.location.city || 'your college';
  return [
    `Cheapest PG near ${locationText}`,
    `Top rated cafes near ${locationText}`,
    `Medical stores near ${locationText} open now`,
  ];
}

function parseQuery(query) {
  const location = findLocation(query);
  const categoryResult = findCategory(query);
  const filters = parseFilters(query);
  const intent = detectIntent(query);

  const categoryDef = SERVICE_CATEGORIES.find((c) => c.id === categoryResult.categoryId);

  return {
    query,
    location,
    categoryId: categoryResult.categoryId,
    categoryTag: categoryResult.tag,
    categoryLabel: categoryDef ? categoryDef.name : 'services',
    filters,
    intent,
    isGeneralStudentLife: isGeneralStudentLifeQuery(query),
  };
}

function getCategoryListCards() {
  return SERVICE_CATEGORIES.map((category) => ({
    id: category.id,
    serviceName: category.name,
    category: category.name,
    price: 'Varies by listing',
    distanceFromCollege: 'Depends on location',
    rating: 'N/A',
    shortDescription: category.description,
    contactInformation: 'Open this category to view service contacts',
    contactName: 'N/A',
    phone: 'N/A',
    email: null,
    address: 'Available across supported college areas',
    city: 'Multi-city',
    nearbyCollege: 'Multiple colleges',
    openingHours: 'Depends on listing',
    facilities: [],
    isVerified: false,
  }));
}

export function getStudentHubRecommendations(query, options = {}) {
  const parsed = parseQuery(query);
  const limit = Math.max(3, Math.min(7, options.limit || 5));

  if (parsed.intent === 'categories') {
    const cards = getCategoryListCards();
    return {
      heading: buildHeading(parsed),
      summary: buildSummary(parsed, cards, cards.length, false),
      parsed,
      recommendations: cards,
      alternatives: [],
      fallbackUsed: false,
      followUpPrompts: getFollowUps(parsed),
    };
  }

  const allServices = getAllServices();

  const byLocation = allServices.filter((s) => serviceMatchesLocation(s, parsed.location));
  const byCategory = byLocation.filter((s) => serviceMatchesCategory(s, parsed.categoryId, parsed.categoryTag));
  const byText = byCategory.filter((s) => serviceMatchesText(s, parsed.query));

  const filteredSource = byText.length > 0 ? byText : byCategory;
  const exactMatches = applyFilters(filteredSource, parsed.filters);

  let finalMatches = exactMatches;
  let usedFallback = false;

  if (finalMatches.length === 0) {
    usedFallback = true;
    finalMatches = filteredSource.length > 0 ? filteredSource : byLocation;
  }

  const ranked = rankServices(finalMatches, parsed.intent).slice(0, limit);
  const alternatives = usedFallback ? rankServices(byLocation, 'recommend').slice(0, 3) : [];

  const recommendationCards = ranked.map(toCard);
  const alternativeCards = alternatives.map(toCard);

  return {
    heading: buildHeading(parsed),
    summary: buildSummary(parsed, recommendationCards, byLocation.length, usedFallback),
    parsed,
    recommendations: recommendationCards,
    alternatives: alternativeCards,
    fallbackUsed: usedFallback,
    followUpPrompts: getFollowUps(parsed),
  };
}

export function formatStudentHubResponse(result) {
  const lines = [];
  lines.push(`${result.heading}:`);
  lines.push('');
  if (result.summary) lines.push(result.summary);
  if (result.summary) lines.push('');

  if (result.recommendations.length === 0) {
    lines.push('No matching services found in the current database.');
  }

  result.recommendations.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.serviceName}`);
    lines.push(`Category: ${item.category}`);
    lines.push(`Price: ${item.price}`);
    lines.push(`Distance from college: ${item.distanceFromCollege}`);
    lines.push(`Rating: ${item.rating}`);
    lines.push(`Address: ${item.address}`);
    lines.push(`Opening hours: ${item.openingHours}`);
    lines.push(`Short description: ${item.shortDescription}`);
    lines.push(`Contact information: ${item.contactInformation}`);
    lines.push('');
  });

  if (result.fallbackUsed && result.alternatives.length > 0) {
    lines.push('No exact matches found. Here are nearby alternatives:');
    lines.push('');
    result.alternatives.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.serviceName} (${item.category})`);
      lines.push(`Price: ${item.price} | Distance: ${item.distanceFromCollege} | Rating: ${item.rating}`);
      lines.push(`Contact: ${item.contactInformation}`);
      lines.push('');
    });
  }

  if (result.parsed.isGeneralStudentLife && result.recommendations.length === 0) {
    lines.push('Student tip: start with housing, food, medical, laundry, and stationery options within 1km of campus for smoother daily life.');
  }

  if (Array.isArray(result.followUpPrompts) && result.followUpPrompts.length > 0) {
    lines.push('Try asking:');
    result.followUpPrompts.forEach((prompt, index) => {
      lines.push(`${index + 1}. ${prompt}`);
    });
  }

  return lines.join('\n').trim();
}
