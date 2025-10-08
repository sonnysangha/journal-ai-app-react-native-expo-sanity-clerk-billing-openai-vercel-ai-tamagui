import { urlFor } from "../sanity/client";

/**
 * Utilities for transforming journal entry data
 */

export interface JournalImage {
  uri: string;
  caption?: string;
  alt?: string;
}

/**
 * Extract plain text content from portable text blocks
 * Used for editing entries where we need to convert back to plain text
 */
export const extractTextContent = (content: any[] | null): string => {
  if (!content) return "";

  return content
    .filter((block) => block._type === "block")
    .map((block) =>
      block.children
        ?.filter((child: any) => child._type === "span")
        .map((child: any) => child.text)
        .join("")
    )
    .join("\n\n");
};

/**
 * Extract images from portable text content
 * Converts Sanity image references to URIs for display/editing
 */
export const extractImages = (content: any[] | null): JournalImage[] => {
  if (!content) return [];

  return content
    .filter((block) => block._type === "image")
    .map((imageBlock) => {
      // Generate image URL using official Sanity URL builder
      const imageUrl = imageBlock.asset
        ? urlFor(imageBlock).width(800).auto("format").url()
        : null;

      return {
        uri: imageUrl || "",
        caption: imageBlock.caption || "",
        alt: imageBlock.alt || "Journal entry image",
      };
    })
    .filter((img) => img.uri); // Only include images with valid URIs
};
