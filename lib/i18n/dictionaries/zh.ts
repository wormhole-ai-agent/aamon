import type { Dictionary } from "./zh-TW";

export const zh = {
  site: {
    tagline: "软件开发与生活笔记",
    description:
      "Aamon 的个人博客：记录 Web 开发、Cloudflare、AI 工具的实践心得，以及阅读与生活随笔。",
  },
  preferences: {
    language: "语言",
    theme: "外观",
    themes: { light: "浅色", dark: "深色", system: "跟随系统" },
  },
  home: {
    empty: "还没有文章。",
  },
  post: {
    back: "← 返回",
    updated: "更新于",
    fallbackNotice: (language: string) =>
      `这篇文章还没有当前语言的版本，以下显示${language}原文。`,
  },
  share: {
    label: "分享",
    copyLink: "复制链接",
    more: "更多⋯",
  },
  notFound: {
    title: "找不到页面",
    heading: "找不到这个页面",
    body: "网址可能输错了，或这篇文章已经下架。",
    home: "回到首页",
  },
  error: {
    title: "发生错误",
    heading: "页面加载失败",
    body: "请稍后再试，若持续发生再反馈给我。",
    retry: "重新加载",
  },
  about: {
    title: "关于",
    heading: "关于 Aamon",
    intro: "这里是 Aamon 的个人介绍，内容整理中。",
    sections: [
      {
        heading: "我在做什么",
        body: "Web 开发、Cloudflare 与 AI 工具的实践与心得。",
      },
    ],
  },
  admin: {
    title: "管理后台",
    viewSite: "查看网站",
    posts: "文章",
    newPost: "新建文章",
    editPost: "编辑文章",
    empty: "还没有文章，点击「新建文章」开始写第一篇。",
    columns: {
      title: "标题",
      status: "状态",
      updatedAt: "更新时间",
      actions: "操作",
    },
    status: { published: "已发布", draft: "草稿" },
    view: "查看",
    edit: "编辑",
    delete: {
      trigger: "删除",
      title: (title: string) => `删除「${title}」？`,
      description: "此操作无法撤销。",
      confirm: "删除文章",
      cancel: "取消",
    },
    editor: {
      title: "标题",
      slug: "网址（留空自动生成）",
      excerpt: "摘要",
      content: "内容",
      write: "编辑",
      preview: "预览",
      loading: "加载中…",
      saveDraft: "保存草稿",
      publish: "发布",
      sourceLocale: "原文语言",
      source: "原文",
      aiDraft: "AI 草稿",
      translating: "翻译中…",
      aiDraftHint: "AI 草稿会覆盖此语言当前的内容，提交前请校对。",
    },
    errors: {
      "title-required": "请输入标题",
      "slug-invalid": "网址只能包含小写英文、数字与连字符",
      invalid: "输入有误",
      "not-found": "找不到文章",
      "slug-taken": "此网址已被使用",
      "no-file": "请选择文件",
      "unsupported-type": "仅支持 PNG / JPEG / WebP / GIF",
      "too-large": "图片不可超过 5 MB",
      "upload-failed": "上传失败",
      "upload-retry": "上传失败，请稍后再试",
      "source-empty": "原文还没有内容可翻译",
      "translate-failed": "AI 翻译失败，请稍后再试",
      "image-failed": "AI 图片生成失败，请稍后再试",
    },
  },
} satisfies Dictionary;
