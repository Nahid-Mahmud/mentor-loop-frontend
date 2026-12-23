import sanitizeHtml from "sanitize-html";

/**
 * Keeps only the tags the course editor can make, so the text cannot run scripts or
 * change the page. Use it every time before `dangerouslySetInnerHTML`. Server code only,
 * because the library is large.
 */
export function cleanHtml(html: string) {
  const clean = sanitizeHtml(html, {
    allowedTags: [
      ...["p", "br", "strong", "em", "u", "h3", "ul", "ol", "li", "a"],
      ...["table", "thead", "tbody", "tr", "th", "td"],
    ],
    allowedAttributes: {
      a: ["href", "rel"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      b: "strong",
      i: "em",
      // The course page already uses h1 and h2.
      h1: "h3",
      h2: "h3",
      h4: "h3",
      h5: "h3",
      h6: "h3",
      a: (tagName, { href = "" }) => ({
        tagName,
        attribs: {
          // Without "https://", the browser reads "example.com" as a page on this site.
          href: /^([a-z][a-z\d+.-]*:|[/#])/i.test(href) ? href : `https://${href}`,
          rel: "nofollow noopener",
        },
      }),
    },
  });

  // A wide table scrolls in its own box, so the page does not scroll sideways on phones.
  return clean
    .replaceAll("<table>", '<div class="overflow-x-auto"><table>')
    .replaceAll("</table>", "</table></div>");
}
