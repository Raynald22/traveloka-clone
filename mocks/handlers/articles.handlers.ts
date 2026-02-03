import { http, HttpResponse, delay } from 'msw';

export const articlesHandlers = [
  // Get featured articles
  http.get('/api/articles/featured', async () => {
    await delay(350);

    return HttpResponse.json({
      data: [
        {
          id: 'article-1',
          title: 'Top 10 Hidden Gems in Southeast Asia',
          excerpt: 'Discover off-the-beaten-path destinations that will take your breath away',
          content: 'Full article content here...',
          imageUrl: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800',
          author: 'Sarah Johnson',
          publishedAt: new Date('2024-12-01').toISOString(),
          category: 'DESTINATION',
          tags: ['Southeast Asia', 'Travel Tips', 'Hidden Gems'],
          readTime: 8,
          isFeatured: true,
        },
        {
          id: 'article-2',
          title: 'How to Plan the Perfect Japan Trip',
          excerpt: 'Your complete guide to planning an unforgettable journey through Japan',
          content: 'Full article content here...',
          imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
          author: 'Michael Chen',
          publishedAt: new Date('2024-11-28').toISOString(),
          category: 'TRAVEL_GUIDE',
          tags: ['Japan', 'Planning', 'Travel Guide'],
          readTime: 12,
          isFeatured: true,
        },
        {
          id: 'article-3',
          title: 'Best Street Food Cities in Asia',
          excerpt: 'Explore the most delicious street food scenes across Asian cities',
          content: 'Full article content here...',
          imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800',
          author: 'Lisa Wong',
          publishedAt: new Date('2024-11-25').toISOString(),
          category: 'FOOD',
          tags: ['Food', 'Asia', 'Street Food'],
          readTime: 6,
          isFeatured: true,
        },
        {
          id: 'article-4',
          title: 'Budget Travel Tips for 2025',
          excerpt: 'Save money while traveling with these expert tips and tricks',
          content: 'Full article content here...',
          imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
          author: 'David Park',
          publishedAt: new Date('2024-12-05').toISOString(),
          category: 'TIPS',
          tags: ['Budget Travel', 'Tips', 'Money Saving'],
          readTime: 10,
          isFeatured: true,
        },
      ],
    });
  }),
];
