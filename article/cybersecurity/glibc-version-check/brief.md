# Brief：glibc 版本號會騙人

- **讀者**：用 Ubuntu 或 Debian 筆電、另外管一台小伺服器約兩年的開發者。
- **知識落差**：會跑系統更新，也會查版本；不知道發行版會把修補移植回舊版本，所以上游版本號不能拿來判斷。
- **主張**：要確認這個漏洞修了沒，別比 glibc 版本號，要比發行版的完整套件版本。
- **搜尋用詞**：en「check glibc version」「glibc vulnerability」；zh-TW「glibc 版本」「linux 漏洞」；zh「linux 提权漏洞」「glibc 版本」。
- **獨家素材**：排程模式，無親身素材，不用第一人稱。反直覺角度取自 `research.md`：數字小的可能修好了，數字大的可能還沒。
- **鉤子**：反應為價值。點名「會查版本號的 Linux 使用者」。最強證據：glibc 公告寫 2.2 到 2.44 受影響，Ubuntu 22.04 的修補版卻仍是 2.35。暫定標題：Your glibc Version Won't Tell You If Linux Is Patched
