import { query } from '@/lib/founder_os_db';
import { SITE_URL } from '@/lib/site-seo';
import { publicProjects } from '@/lib/projects';

export const dynamic = 'force-dynamic';

const link = (title, path, description) => `- [${title}](${SITE_URL}${path}): ${description}`;
const text = value => String(value || '').replace(/[\r\n]+/g, ' ').replace(/([\[\]\\])/g, '\\$1').trim();

export async function GET() {
  const sections = [
    '# InfronixWeb',
    '',
    '> InfronixWeb is an agency in Ahmedabad, Gujarat, India providing website development, digital marketing and SEO.',
    '',
    'Use official pages for business facts. Educational articles about AI search are SEO guidance. Pricing, client results and other claims should be stated only when published on the website.',
    '',
    '## Services',
    link('Website Development', '/web-development', 'Business websites, online stores, landing pages and website redesign.'),
    link('Digital Marketing', '/digital-marketing', 'Social media, online advertising and marketing plans.'),
    link('SEO', '/seo', 'Website health, useful content, local search and search visibility.'),
    link('Service overview', '/services', 'The three main services and their scope.'),
    link('Local SEO', '/seo/local-seo-services-ahmedabad', 'Google Business Profile, Google Maps visibility and local business information.'),
    link('E-commerce Websites', '/web-development/ecommerce-website-development-ahmedabad', 'Online stores, product catalogues, payments and mobile checkout.'),
    link('Sanand', '/digital-marketing-agency/sanand', 'Website, SEO and digital marketing services from the InfronixWeb office in Sanand.'),
    link('Areas we serve', '/digital-marketing-agency', 'Gujarat cities served from the InfronixWeb office in Sanand.'),
    link('Manufacturers', '/digital-marketing-for-manufacturers', 'Websites, SEO and lead generation for manufacturers, exporters and B2B suppliers.'),
    '',
    '## Digital Marketing Details',
    link('Google Ads', '/google-ads', 'Search campaign planning and management.'),
    link('Meta Ads', '/meta-ads', 'Facebook and Instagram advertising.'),
    link('ChatGPT Ads', '/chatgpt-ads', 'Sponsored placements inside ChatGPT conversations.'),
    link('Influencer Marketing', '/influencer-marketing', 'Creator shortlisting, collaborations and campaign reporting on Instagram and Facebook.'),
    link('Social Media Marketing', '/digital-marketing/social-media-marketing', 'Content planning and social media management.'),
    link('Paid Advertising', '/digital-marketing/paid-advertising', 'Advertising channels, budgets and reporting.'),
    link('Performance Marketing', '/performance-marketing', 'Campaigns evaluated through enquiries and business outcomes.'),
    '',
    '## Company',
    link('About and team', '/about', 'Company approach and current public team profiles.'),
    link('Selected work', '/projects', 'Projects shown in the public portfolio.'),
    link('Pricing', '/pricing', 'Website packages from ₹10,000 and add-on prices. Monthly plans: SEO from ₹2,000, social media management from ₹5,000, Google & Meta Ads management from ₹6,000 (ad spend extra) and ChatGPT Ads setup at ₹2,000.'),
    link('Contact', '/contact', 'Business enquiries and contact information.'),
    link('Discuss a project', '/start-project', 'Share website, digital marketing or SEO requirements.'),
    '',
    '## Website Projects',
    ...publicProjects.map(project => link(project.title, `/projects/${project.slug}`, project.desc)),
    '',
    '## Articles',
    link('Blog', '/blog', 'Current published articles from the admin CMS.'),
  ];
  try {
    const { rows } = await query(`SELECT title,slug,excerpt FROM founder_os_blogs
      WHERE status='Published' OR (status='Scheduled' AND scheduled_for<=NOW())
      ORDER BY COALESCE(published_at,scheduled_for,created_at) DESC,id DESC`);
    sections.push(...rows.map(post => link(text(post.title), `/blog/${encodeURIComponent(post.slug)}`, text(post.excerpt).slice(0, 220))));
  } catch {
    // Keep the business overview available during a temporary database outage.
  }
  sections.push('', '## Contact', 'Email: support@infronixweb.in', 'Phone: +91 63557 92936', 'Based in Sanand, Ahmedabad, Gujarat, India.', '');
  return new Response(sections.join('\n'), { headers: {
    'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store',
  } });
}
