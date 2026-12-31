# Brief：Git 3.0 預設 SHA-256

- **讀者**：工作兩三年的工程師，習慣先在本機 `git init`，再到 GitHub、GitLab 或公司的 Bitbucket 開空 repo 推上去。
- **知識落差**：知道 commit ID 是雜湊值；不知道新舊格式不能互推、建好後換不掉，也不知道 Git 3.0 會改預設。
- **主張**：現在就把自己的預設釘在 SHA-1，等主機、CI 與編輯器都確認支援，再逐個專案選用 SHA-256。
- **搜尋用詞**：en「git 3.0 sha256」「git sha256 support」；zh-TW「git 3.0」「git sha256」；zh「git 3.0 sha256」。
- **獨家素材**：排程模式，無親身素材，不用第一人稱。反直覺角度：更安全的新預設，第一個後果是推不上去。
- **鉤子**：反應選「震驚」。點名用 `git init` 開新專案的人；證據是以 3.0 預設編譯的 Git 2.98 實測錯誤訊息，加上 GitHub 文件「不能更換」；暫定標題「Git 3.0 Moves to SHA-256. Your Next Push Could Bounce」。
