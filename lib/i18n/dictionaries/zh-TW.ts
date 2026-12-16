export const zhTW = {
  site: {
    tagline: "軟體開發與生活筆記",
    description:
      "Aamon 的個人部落格：記錄 Web 開發、Cloudflare、AI 工具的實作心得，以及閱讀與生活隨筆。",
  },
  preferences: {
    language: "語言",
    theme: "外觀",
    themes: { light: "淺色", dark: "深色", system: "跟隨系統" },
  },
  home: {
    empty: "還沒有文章。",
  },
  post: {
    back: "← 返回",
    updated: "更新於",
    fallbackNotice: (language: string) =>
      `此文章尚無目前語言的版本，以下顯示${language}原文。`,
  },
  share: {
    label: "分享",
    copyLink: "複製連結",
    more: "更多⋯",
  },
  notFound: {
    title: "找不到頁面",
    heading: "找不到這個頁面",
    body: "網址可能打錯了，或這篇文章已經下架。",
    home: "回到首頁",
  },
  error: {
    title: "發生錯誤",
    heading: "頁面載入失敗",
    body: "請稍後再試，若持續發生再回報給我。",
    retry: "重新載入",
  },
  about: {
    title: "關於",
    heading: "關於 Aamon",
    intro: "這裡是 Aamon 的個人介紹，內容整理中。",
    sections: [
      {
        heading: "我在做什麼",
        body: "Web 開發、Cloudflare 與 AI 工具的實作與心得。",
      },
    ],
  },
  admin: {
    title: "管理後台",
    viewSite: "查看網站",
    posts: "文章",
    newPost: "新增文章",
    editPost: "編輯文章",
    empty: "還沒有文章，按「新增文章」開始寫第一篇。",
    columns: {
      title: "標題",
      status: "狀態",
      updatedAt: "更新時間",
      actions: "操作",
    },
    status: { published: "已發佈", draft: "草稿" },
    view: "檢視",
    edit: "編輯",
    delete: {
      trigger: "刪除",
      title: (title: string) => `刪除「${title}」？`,
      description: "此操作無法復原。",
      confirm: "刪除文章",
      cancel: "取消",
    },
    editor: {
      title: "標題",
      slug: "網址（留空自動產生）",
      excerpt: "摘要",
      content: "內容",
      write: "編輯",
      preview: "預覽",
      loading: "載入中…",
      saveDraft: "儲存草稿",
      publish: "發佈",
      sourceLocale: "原文語言",
      source: "原文",
      aiDraft: "AI 草稿",
      translating: "翻譯中…",
      aiDraftHint: "AI 草稿會覆蓋此語言目前的內容，送出前請校對。",
    },
    errors: {
      "title-required": "請輸入標題",
      "slug-invalid": "網址只能包含小寫英數與連字號",
      invalid: "輸入有誤",
      "not-found": "找不到文章",
      "slug-taken": "此網址已被使用",
      "no-file": "請選擇檔案",
      "unsupported-type": "僅支援 PNG / JPEG / WebP / GIF",
      "too-large": "圖片不可超過 5 MB",
      "upload-failed": "上傳失敗",
      "upload-retry": "上傳失敗，請稍後再試",
      "source-empty": "原文尚無內容可翻譯",
      "translate-failed": "AI 翻譯失敗，請稍後再試",
      "image-failed": "AI 圖片生成失敗，請稍後再試",
    },
  },
};

export type Dictionary = typeof zhTW;
