"use client";

import { useAdminDictionary } from "@/components/admin-dictionary";
import { useActionState, useState } from "react";
import { savePost } from "@/app/admin/actions";
import { AiDraftButton } from "@/components/ai-draft-button";
import { PostTranslationFields } from "@/components/post-translation-fields";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LOCALE_META, LOCALES, SOURCE_LOCALE } from "@/lib/i18n/config";
import type { Locale } from "@/lib/i18n/config";
import { TRANSLATION_FIELDS, translationFieldName } from "@/lib/post-fields";
import type { Translation } from "@/lib/post-input";
import type { CategoryOption } from "@/lib/categories";
import type { EditablePost } from "@/lib/posts";

const EMPTY: Translation = { title: "", excerpt: "", content: "" };

const localeItems = LOCALES.map((value) => ({
  value,
  label: LOCALE_META[value].label,
}));

function initialDrafts(post?: EditablePost): Record<Locale, Translation> {
  return {
    "zh-TW": post?.translations["zh-TW"] ?? EMPTY,
    zh: post?.translations.zh ?? EMPTY,
    en: post?.translations.en ?? EMPTY,
  };
}

const NO_CATEGORY = "none";

export function PostEditor({
  post,
  categories,
}: {
  post?: EditablePost;
  categories: Array<CategoryOption>;
}) {
  const [state, action, saving] = useActionState(savePost, null);
  const [drafts, setDrafts] = useState(() => initialDrafts(post));
  const [sourceLocale, setSourceLocale] = useState<Locale>(
    post?.sourceLocale ?? SOURCE_LOCALE,
  );
  const [categoryId, setCategoryId] = useState(
    post?.categoryId === null || post?.categoryId === undefined
      ? NO_CATEGORY
      : String(post.categoryId),
  );
  const [activeLocale, setActiveLocale] = useState<Locale>(sourceLocale);
  const { editor, errors } = useAdminDictionary().admin;
  const categoryItems = [
    { value: NO_CATEGORY, label: editor.uncategorized },
    ...categories.map(({ id, name }) => ({ value: String(id), label: name })),
  ];

  const errorLocale = state?.field === "title" ? state.locale : undefined;
  const [shownState, setShownState] = useState(state);
  const [submissions, setSubmissions] = useState(0);
  if (state !== shownState) {
    setShownState(state);
    setSubmissions((count) => count + 1);
    if (state?.locale) {
      setActiveLocale(state.locale);
    }
  }

  return (
    <form action={action} className="flex flex-col gap-4">
      {post && <input type="hidden" name="id" value={post.id} />}
      {LOCALES.flatMap((locale) =>
        TRANSLATION_FIELDS.map((field) => (
          <input
            key={translationFieldName(field, locale)}
            type="hidden"
            name={translationFieldName(field, locale)}
            value={drafts[locale][field]}
          />
        )),
      )}

      <div className="flex flex-wrap items-start gap-4">
        <div className="flex min-w-64 flex-1 flex-col gap-2">
          <Label htmlFor="slug">{editor.slug}</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={state?.values.slug ?? post?.slug}
            readOnly={Boolean(post?.publishedAt)}
            placeholder="my-post"
            aria-invalid={state?.field === "slug"}
            aria-describedby={
              state?.field === "slug" ? "slug-error" : undefined
            }
          />
          {state?.field === "slug" && (
            <p
              id="slug-error"
              role="alert"
              className="text-destructive text-sm"
            >
              {errors[state.error]}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label>{editor.category}</Label>
          <input
            type="hidden"
            name="categoryId"
            value={categoryId === NO_CATEGORY ? "" : categoryId}
          />
          <Select
            items={categoryItems}
            value={categoryId}
            onValueChange={(next: string | null) => {
              if (next) {
                setCategoryId(next);
              }
            }}
          >
            <SelectTrigger
              aria-label={editor.category}
              aria-invalid={state?.field === "category"}
              aria-describedby={
                state?.field === "category" ? "category-error" : undefined
              }
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              {categoryItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {state?.field === "category" && (
            <p
              id="category-error"
              role="alert"
              className="text-destructive text-sm"
            >
              {errors[state.error]}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <Label>{editor.sourceLocale}</Label>
          <Select
            name="sourceLocale"
            items={localeItems}
            value={sourceLocale}
            onValueChange={(next: Locale | null) => {
              if (next) {
                setSourceLocale(next);
              }
            }}
          >
            <SelectTrigger aria-label={editor.sourceLocale}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              {localeItems.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs
        value={activeLocale}
        onValueChange={(next: Locale) => setActiveLocale(next)}
      >
        <TabsList>
          {LOCALES.map((locale) => (
            <TabsTrigger key={locale} value={locale}>
              {LOCALE_META[locale].label}
              {locale === sourceLocale && (
                <Badge variant="secondary">{editor.source}</Badge>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
        {LOCALES.map((locale) => (
          <TabsContent key={locale} value={locale}>
            <PostTranslationFields
              locale={locale}
              value={drafts[locale]}
              update={(change) =>
                setDrafts((previous) => ({
                  ...previous,
                  [locale]: {
                    ...previous[locale],
                    ...change(previous[locale]),
                  },
                }))
              }
              titleError={errorLocale === locale && state ? state.error : null}
              actions={
                locale === sourceLocale ? null : (
                  <AiDraftButton
                    key={submissions}
                    source={drafts[sourceLocale]}
                    from={sourceLocale}
                    to={locale}
                    onDraft={(translation) =>
                      setDrafts((previous) => ({
                        ...previous,
                        [locale]: translation,
                      }))
                    }
                  />
                )
              }
            />
          </TabsContent>
        ))}
      </Tabs>

      {state?.field === "form" && (
        <p role="alert" className="text-destructive text-sm">
          {errors[state.error]}
        </p>
      )}

      <div className="flex gap-2">
        <Button
          type="submit"
          name="status"
          value="draft"
          variant="outline"
          disabled={saving}
        >
          {editor.saveDraft}
        </Button>
        <Button type="submit" name="status" value="published" disabled={saving}>
          {editor.publish}
        </Button>
      </div>
    </form>
  );
}
