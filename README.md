# Blackburn Foundation - Next.js Website

A modern, responsive website built with Next.js 14, Tailwind CSS, and TypeScript. This project is a complete rebuild of the original WordPress theme, featuring improved performance, modern design, and a streamlined content management approach.

## Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first, fully responsive layout
- **SEO Optimized**: Meta tags, Open Graph, structured data
- **Performance**: Image optimization, static generation, lazy loading
- **Accessibility**: WCAG compliant, keyboard navigation, screen reader support
- **Content Management**: Markdown-based blog posts with frontmatter

## Project Structure

```
blackburn-foundation-nextjs/
├── app/                      # Next.js App Router pages
│   ├── about/               # About page
│   ├── blog/                # Blog listing and posts
│   │   ├── [slug]/          # Individual blog post
│   │   ├── category/[category]/ # Category archive
│   │   └── tag/[tag]/       # Tag archive
│   ├── contact/             # Contact page
│   ├── search/              # Search results page
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   ├── not-found.tsx        # 404 page
│   └── page.tsx             # Home page
├── components/              # Reusable React components
│   ├── Footer.tsx           # Site footer
│   ├── Header.tsx           # Site header with navigation
│   ├── PageHeader.tsx       # Page header component
│   ├── PostCard.tsx         # Blog post card
│   └── SearchForm.tsx       # Search form component
├── content/                 # Markdown content
│   └── posts/               # Blog posts (Markdown)
├── lib/                     # Utility functions
│   ├── pages.ts             # Page content utilities
│   └── posts.ts             # Blog post utilities
├── public/                  # Static assets
│   ├── images/              # Image assets
│   └── robots.txt           # Robots file
├── next.config.js           # Next.js configuration
├── package.json             # Dependencies
├── tailwind.config.ts       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Navigate to the project directory:
   ```bash
   cd blackburn-foundation-nextjs
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm run start
```

## Content Management

### Blog Posts

Blog posts are stored as Markdown files in the `content/posts/` directory. Each post uses frontmatter for metadata:

```markdown
---
title: "Post Title"
date: "2024-01-15"
excerpt: "A brief description of the post"
author: "Author Name"
featuredImage: "https://example.com/image.jpg"
categories:
  - "Category1"
  - "Category2"
tags:
  - "tag1"
  - "tag2"
---

Your post content here in Markdown format.
```

### Adding New Posts

1. Create a new `.md` file in `content/posts/`
2. Add the required frontmatter (title, date, excerpt)
3. Write your content in Markdown
4. The post will automatically appear on the blog

### Supported Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Post title |
| `date` | Yes | Publication date (YYYY-MM-DD) |
| `excerpt` | Yes | Brief description for previews |
| `author` | No | Author name |
| `featuredImage` | No | Hero image URL |
| `categories` | No | Array of category names |
| `tags` | No | Array of tag names |

## WordPress to Next.js Migration Notes

### Content Mapping

| WordPress | Next.js |
|-----------|---------|
| Posts | Markdown files in `content/posts/` |
| Pages | Static pages in `app/` directory |
| Categories | Frontmatter `categories` array |
| Tags | Frontmatter `tags` array |
| Featured Images | Frontmatter `featuredImage` URL |
| Comments | Consider third-party solution (Disqus, etc.) |
| Sidebar Widgets | React components |

### Template Mapping

| WordPress Template | Next.js Page |
|-------------------|--------------|
| `index.php` | `app/page.tsx` |
| `single.php` | `app/blog/[slug]/page.tsx` |
| `page.php` | `app/[page]/page.tsx` |
| `archive.php` | `app/blog/page.tsx` |
| `search.php` | `app/search/page.tsx` |
| `404.php` | `app/not-found.tsx` |
| `header.php` | `components/Header.tsx` |
| `footer.php` | `components/Footer.tsx` |

### Theme Features Preserved

- ✅ Responsive navigation with mobile menu
- ✅ Skip to content link (accessibility)
- ✅ Custom logo support
- ✅ Featured images
- ✅ Post categories and tags
- ✅ Search functionality
- ✅ Archive pages (category, tag)
- ✅ 404 page with search
- ✅ SEO meta tags

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    // ... customize your brand colors
  },
}
```

### Typography

The site uses Inter (sans-serif) and Merriweather (serif) fonts, configured in `app/layout.tsx`.

### Navigation

Edit the navigation links in `components/Header.tsx`:

```typescript
const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  // Add more links...
];
```

## Optional Enhancements

### Adding a CMS

For easier content management, consider integrating:
- [Contentlayer](https://contentlayer.dev/) - Type-safe content
- [Sanity](https://www.sanity.io/) - Headless CMS
- [Strapi](https://strapi.io/) - Open-source headless CMS

### Adding Comments

Consider integrating:
- [Disqus](https://disqus.com/)
- [Giscus](https://giscus.app/) - GitHub Discussions
- Custom solution with database

### Analytics

Add analytics with:
- [Vercel Analytics](https://vercel.com/analytics)
- [Google Analytics](https://analytics.google.com/)
- [Plausible](https://plausible.io/)

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy automatically

### Other Platforms

- [Netlify](https://netlify.com)
- [AWS Amplify](https://aws.amazon.com/amplify/)
- Self-hosted with Node.js

## License

This project is based on the original Underscores (_s) WordPress theme, licensed under GPL v2 or later.

## Support

For questions or issues, please open an issue in the repository or contact the Blackburn Foundation team.
