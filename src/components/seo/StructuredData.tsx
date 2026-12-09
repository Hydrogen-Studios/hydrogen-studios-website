import { canonicalUrl, organizationId, seoPages, siteUrl, studioLogo, websiteId, type SeoPage } from "@/lib/seo";
import { site } from "@/lib/site-config";
import { studioLinks } from "@/lib/studio-links";

export default function StructuredData({ page }: { page: SeoPage }) {
  const info = seoPages[page];
  const url = canonicalUrl(info.path);
  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: info.title,
    description: info.description,
    isPartOf: { "@id": websiteId },
    ...(page === "home" ? { about: { "@id": organizationId } } : { mainEntity: { "@id": `${url}#product` } }),
  };
  const graph = page === "home"
    ? [
        {
          "@type": "Organization",
          "@id": organizationId,
          name: site.name,
          legalName: site.legalName,
          url: `${siteUrl}/`,
          logo: canonicalUrl(studioLogo),
          sameAs: [studioLinks.instagram, studioLinks.youtube],
        },
        {
          "@type": "WebSite",
          "@id": websiteId,
          url: `${siteUrl}/`,
          name: site.name,
          publisher: { "@id": organizationId },
        },
        webpage,
      ]
    : [
        webpage,
        {
          "@type": page === "speedbreak" ? "VideoGame" : "SoftwareApplication",
          "@id": `${url}#product`,
          name: info.name,
          url,
          description: info.description,
          creator: { "@id": organizationId },
          ...(page === "speedbreak" ? {} : { applicationCategory: "DeveloperApplication" }),
        },
      ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}
