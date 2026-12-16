import type { Dictionary } from "./zh-TW";

export const en = {
  site: {
    tagline: "Notes on software and life",
    description:
      "Aamon's personal blog — hands-on notes on web development, Cloudflare and AI tools, plus essays on reading and life.",
  },
  preferences: {
    language: "Language",
    theme: "Appearance",
    themes: { light: "Light", dark: "Dark", system: "System" },
  },
  home: {
    empty: "No posts yet.",
  },
  post: {
    back: "← Back",
    updated: "Updated",
    fallbackNotice: (language: string) =>
      `This post is not yet available in your language. Showing the original ${language} version.`,
  },
  share: {
    label: "Share",
    copyLink: "Copy link",
    more: "More…",
  },
  notFound: {
    title: "Page not found",
    heading: "This page could not be found",
    body: "The URL may be mistyped, or the post has been taken down.",
    home: "Back to home",
  },
  error: {
    title: "Something went wrong",
    heading: "This page failed to load",
    body: "Please try again shortly. If it keeps happening, let me know.",
    retry: "Try again",
  },
  about: {
    title: "About",
    heading: "About Aamon",
    intro: "A short introduction to Aamon. Content coming soon.",
    sections: [
      {
        heading: "What I do",
        body: "Hands-on notes on web development, Cloudflare and AI tools.",
      },
    ],
  },
  admin: {
    title: "Admin",
    viewSite: "View site",
    posts: "Posts",
    newPost: "New post",
    editPost: "Edit post",
    empty: "No posts yet. Select “New post” to write the first one.",
    columns: {
      title: "Title",
      status: "Status",
      updatedAt: "Updated",
      actions: "Actions",
    },
    status: { published: "Published", draft: "Draft" },
    view: "View",
    edit: "Edit",
    delete: {
      trigger: "Delete",
      title: (title: string) => `Delete “${title}”?`,
      description: "This action cannot be undone.",
      confirm: "Delete post",
      cancel: "Cancel",
    },
    editor: {
      title: "Title",
      slug: "Slug (leave blank to generate)",
      excerpt: "Excerpt",
      content: "Content",
      write: "Write",
      preview: "Preview",
      loading: "Loading…",
      saveDraft: "Save draft",
      publish: "Publish",
      sourceLocale: "Original language",
      source: "Original",
      aiDraft: "AI draft",
      translating: "Translating…",
      aiDraftHint:
        "The AI draft replaces this language's current content. Review it before saving.",
      xCopy: "Copy to X",
      xCopied: "Copied. Paste into the X editor",
      xCover: "Cover (save it, then upload in the cover field)",
      xImages: "Body images (upload by placeholder order)",
      xCopyFailed: "Copy failed",
    },
    errors: {
      "title-required": "Enter a title",
      "slug-invalid":
        "Slug may only contain lowercase letters, digits and hyphens",
      invalid: "Invalid input",
      "not-found": "Post not found",
      "slug-taken": "This slug is already in use",
      "no-file": "Choose a file",
      "unsupported-type": "Only PNG / JPEG / WebP / GIF are supported",
      "too-large": "Images must be 5 MB or smaller",
      "upload-failed": "Upload failed",
      "upload-retry": "Upload failed, please try again later",
      "source-empty": "The original has no content to translate yet",
      "translate-failed": "AI translation failed, please try again later",
      "image-failed": "AI image generation failed, please try again later",
    },
  },
} satisfies Dictionary;
