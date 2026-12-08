import { tests } from "@/app/data/tests";
import { prices } from "@/app/data/prices";
import { locations } from "@/app/data/locations";
import { blogs } from "@/app/data/blogs";
import { services } from "@/app/data/services";
import { packages } from "@/app/data/packages";
import SITE_CONFIG from "@/app/SITE_CONFIG";

export default function sitemap() {
  const baseUrl = SITE_CONFIG.url || "https://www.dkbhangallab.com";
  const now = new Date();

  // 1. Static Core Pages
  const staticRoutes = [
    {
      url: `${baseUrl}`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/packages`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/health-assesment`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // 2. Published Tests
  const testRoutes = tests
    .filter((test) => test.status === "published")
    .map((test) => ({
      url: `${baseUrl}/tests/${test.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  // 3. Price Hub Pages
  const priceRoutes = prices.map((price) => ({
    url: `${baseUrl}/prices/${price.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 4. Location Landing Pages
  const locationRoutes = locations.map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  // 5. Blog Guides
  const blogRoutes = blogs.map((blog) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: blog.updatedAt
      ? new Date(blog.updatedAt)
      : blog.publishedAt
        ? new Date(blog.publishedAt)
        : now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  // 6. Service Pages
  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // 7. Package Detail Pages
  const packageRoutes = packages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...testRoutes,
    ...priceRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...serviceRoutes,
    ...packageRoutes,
  ];
}
