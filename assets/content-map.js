// assets/content-map.js
// Defines site content sections and a search/filter function for static pages.

const contentSections = [
  {
    id: 'intro',
    title: '首页介绍',
    keywords: ['米兰体育app', '体育赛事', '首页', '运动'],
    content: '欢迎来到米兰体育app，获取最新体育动态。'
  },
  {
    id: 'news',
    title: '体育新闻',
    keywords: ['米兰体育app', '新闻', '赛事报道', '比分'],
    content: '查看最新体育新闻与赛事结果。'
  },
  {
    id: 'live',
    title: '直播专区',
    keywords: ['米兰体育app', '直播', '实时比分', '视频'],
    content: '观看精彩赛事直播，体验米兰体育app。'
  },
  {
    id: 'stats',
    title: '统计数据',
    keywords: ['米兰体育app', '统计', '数据分析', '排名'],
    content: '深度数据分析和排名，尽在米兰体育app。'
  },
  {
    id: 'contact',
    title: '联系我们',
    keywords: ['米兰体育app', '客服', '联系方式', '支持'],
    content: '如需帮助，请联系米兰体育app官方客服。'
  }
];

// Example URL string – for documentation or configuration
const baseUrl = 'https://web-milanosport.com';

/**
 * Search content sections by a query string.
 * Matches against title, keywords, and content.
 * Returns an array of matching section copies.
 *
 * @param {string} query - The search query.
 * @returns {Array} Matching sections with id and title.
 */
function searchSections(query) {
  if (!query || typeof query !== 'string') return [];
  const lowerQuery = query.toLowerCase().trim();
  if (lowerQuery.length === 0) return [];

  const results = [];

  for (const section of contentSections) {
    const titleMatch = section.title.toLowerCase().includes(lowerQuery);
    const keywordMatch = section.keywords.some(kw =>
      kw.toLowerCase().includes(lowerQuery)
    );
    const contentMatch = section.content.toLowerCase().includes(lowerQuery);

    if (titleMatch || keywordMatch || contentMatch) {
      results.push({
        id: section.id,
        title: section.title,
        keywords: section.keywords.slice(), // copy
        matched: []
      });
      // record what matched
      if (titleMatch) results[results.length - 1].matched.push('title');
      if (keywordMatch) results[results.length - 1].matched.push('keywords');
      if (contentMatch) results[results.length - 1].matched.push('content');
    }
  }

  return results;
}

/**
 * Filter sections by a specific keyword (exact match or substring).
 *
 * @param {string} keyword - Keyword to filter by.
 * @returns {Array} Sections that contain the keyword.
 */
function filterByKeyword(keyword) {
  if (!keyword || typeof keyword !== 'string') return [];
  const lower = keyword.toLowerCase().trim();
  if (lower.length === 0) return [];

  return contentSections.filter(section =>
    section.keywords.some(kw => kw.toLowerCase().includes(lower))
  ).map(s => ({ id: s.id, title: s.title }));
}

/**
 * Get a section by its id.
 *
 * @param {string} id - Section identifier.
 * @returns {object|null} Section object or null.
 */
function getSectionById(id) {
  if (!id) return null;
  const found = contentSections.find(s => s.id === id);
  return found ? { ...found } : null;
}

/**
 * Return all section ids and titles.
 *
 * @returns {Array} List of { id, title }.
 */
function listSections() {
  return contentSections.map(s => ({
    id: s.id,
    title: s.title
  }));
}

// Example usage (commented out – uncomment to test in browser or Node):
// console.log('All sections:', listSections());
// console.log('Search for "米兰体育":', searchSections('米兰体育'));
// console.log('Search for "直播":', searchSections('直播'));
// console.log('Filter by keyword "体育app":', filterByKeyword('体育app'));
// console.log('Get section "news":', getSectionById('news'));

// Export for Node.js or bundler (optional)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    contentSections,
    baseUrl,
    searchSections,
    filterByKeyword,
    getSectionById,
    listSections
  };
}