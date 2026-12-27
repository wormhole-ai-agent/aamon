# Product

Aamon is Aamon's personal blog of notes on the future, information security and AI. It runs on Cloudflare Workers at <https://www.aamon.cc>.

Target users: unknown.

## Reader features

- Readers browse published posts on the home page and on category pages.
- The interface is available in Traditional Chinese, Simplified Chinese and English with URL prefixes. It follows the browser language and can be switched.
- A post can have several language versions. When one is missing, the original is shown with a notice.
- Readers can sign in with Google, GitHub or an emailed sign-in link and save posts to their favorites.
- A post can be shared by copying its link or sending it to X, Facebook or LINE.
- The site has an About page, an RSS feed for each language, a sitemap and `llms.txt`.
- The site has a single dark theme.

## Author features

- The author writes posts in Markdown with a live preview at `/admin`, and manages drafts, publishing and categories there.
- Uploaded images are stored in R2 and their links are inserted into the Markdown.
- Workers AI can generate a translation draft in another language for the author to proofread and save.
- A post can be copied in a format the X editor accepts, with its cover and inline images listed.
- An admin API creates, updates and publishes drafts, manages categories, and generates or uploads images.
