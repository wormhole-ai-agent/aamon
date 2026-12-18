import { expect, test } from "vitest";
import { negotiateLocale } from "../lib/i18n/config";
import { decideProxy, localizedPath, swapLocale } from "../lib/i18n/routing";

test("依 Accept-Language 與 q 值協商語言，無法對應時用 en", () => {
  expect(negotiateLocale("zh-TW,zh;q=0.9,en;q=0.8")).toBe("zh-TW");
  expect(negotiateLocale("zh-HK")).toBe("zh-TW");
  expect(negotiateLocale("zh-Hant-SG")).toBe("zh-TW");
  expect(negotiateLocale("zh-CN,zh;q=0.9")).toBe("zh");
  expect(negotiateLocale("zh-Hans-TW")).toBe("zh");
  expect(negotiateLocale("zh")).toBe("zh");
  expect(negotiateLocale("en-GB")).toBe("en");
  expect(negotiateLocale("fr-FR,de;q=0.8")).toBe("en");
  expect(negotiateLocale("fr,zh-TW;q=0.5")).toBe("zh-TW");
  expect(negotiateLocale("en;q=0.3,zh-CN;q=0.7")).toBe("zh");
  expect(negotiateLocale("zh-TW;q=0,en")).toBe("en");
  expect(negotiateLocale(null)).toBe("en");
});

test("無前綴路徑導向語言版本：cookie 優先於瀏覽器", () => {
  const request = { cookieLocale: undefined, acceptLanguage: "zh-CN" };
  expect(decideProxy({ ...request, pathname: "/" })).toEqual({
    kind: "redirect",
    status: 307,
    pathname: "/zh",
  });
  expect(decideProxy({ ...request, pathname: "/posts/hello" })).toEqual({
    kind: "redirect",
    status: 307,
    pathname: "/zh/posts/hello",
  });
  expect(
    decideProxy({ ...request, cookieLocale: "en", pathname: "/" }),
  ).toMatchObject({ pathname: "/en" });
  expect(
    decideProxy({ ...request, cookieLocale: "xx", pathname: "/" }),
  ).toMatchObject({ pathname: "/zh" });
});

test("已帶前綴放行，大小寫錯誤以 308 正規化", () => {
  const request = { cookieLocale: "en", acceptLanguage: "en" };
  expect(decideProxy({ ...request, pathname: "/zh-TW/posts/a" })).toEqual({
    kind: "pass",
  });
  expect(decideProxy({ ...request, pathname: "/zh-tw/posts/a" })).toEqual({
    kind: "redirect",
    status: 308,
    pathname: "/zh-TW/posts/a",
  });
  expect(decideProxy({ ...request, pathname: "/EN" })).toEqual({
    kind: "redirect",
    status: 308,
    pathname: "/en",
  });
});

test("/admin 一律交給 Access 驗證，不做語言導向", () => {
  const request = { cookieLocale: undefined, acceptLanguage: "zh-TW" };
  expect(decideProxy({ ...request, pathname: "/admin" })).toEqual({
    kind: "admin",
  });
  expect(decideProxy({ ...request, pathname: "/admin/posts/1" })).toEqual({
    kind: "admin",
  });
  expect(decideProxy({ ...request, pathname: "/administrator" })).toMatchObject(
    { kind: "redirect", pathname: "/zh-TW/administrator" },
  );
});

test("切換語言保留路徑", () => {
  expect(localizedPath("en")).toBe("/en");
  expect(localizedPath("zh", "/posts/a")).toBe("/zh/posts/a");
  expect(swapLocale("/zh-TW/posts/a", "en")).toBe("/en/posts/a");
  expect(swapLocale("/zh-TW", "zh")).toBe("/zh");
  expect(swapLocale("/posts/a", "en")).toBe("/en/posts/a");
});

test("/api 路徑直接放行，不加語言前綴", () => {
  expect(
    decideProxy({
      pathname: "/api/auth/get-session",
      cookieLocale: undefined,
      acceptLanguage: null,
    }),
  ).toEqual({ kind: "pass" });
});
