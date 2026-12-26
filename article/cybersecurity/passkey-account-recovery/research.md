# passkey 與帳號救援：研究彙整

研究日期：2026-12-26。

## 重點

1. 2026-12-17，YouTuber SpawnPoiint 開了 2FA 與 passkey 的 PlayStation 帳號仍被接管；據其轉述 Sony 代表的說法，攻擊者只給了線上客服部分登入資料與一筆交易編號，就改掉登入信箱。[1]
2. 2025-12-22，Numerama 記者 Nicolas Lellouche 的 passkey 帳號同一天被接管兩次；客服只問 PSN 名稱與一筆舊交易編號。[2]
3. 兩案都沒有 passkey 密碼學被破解的證據，被繞過的是帳號救援流程。[1][2]
4. Google 說明：新增 passkey 不會變更或移除帳號上既有的登入與救援方式；登入時可點「Try another way」走回舊方式。[4]
5. NIST SP 800-63B-4 對 AAL2 帳號的救援要求：兩組以不同方式取得的救援碼、一組救援碼加一個已綁定的單因素驗證器，或重新做身分核驗；每次救援都必須通知用戶。同時允許經風險分析並留存文件的其他方法（例如客服）。[3]
6. CISA／FBI 等（AA23-320A，2025-07-29 更新）：Scattered Spider 假扮員工，說服 IT 服務台重設密碼、把 MFA 移到攻擊者的裝置。[5]
7. 微軟（2026-09-09）：2026-05 起有人假冒 IT 服務台，以「更新 passkey」為由誘導員工到假登入頁。[6]

## 數據

- SpawnPoiint 案：攻擊者買了超過 100 款遊戲，凍結銀行卡後才停止；帳號已恢復、款項已退；Sony 把帳號升到較高安全等級，限制自動客服能做的變更。[1]
- Lellouche 案時間（2025-12-22，當地時間）：14:51 收到信箱變更通知；11 分鐘後 PayPal 扣款 9.99 歐元；17:28 取回；18:04 再度被改。[2]
- 外洩來源：2023-04 一篇文章的截圖含交易編號，事後已刪但被人保存。[2]
- 讀者向 Lellouche 回報：客服也接受付款卡末幾碼或主機序號，舊卡、舊主機也算。[2]
- 後來一位客服問了出生日期、原始信箱、原始名稱。[2]
- 2026-05-18 Colin Moriarty 帳號被盜，本人說沒貼過交易編號。[7]
- NIST 救援碼時效：簡訊或語音 10 分鐘、電子郵件 24 小時。[3]

## 正反觀點

- passkey 仍值得開：不會被輸入假網站，擋掉釣魚與撞庫，這是多數人會遇到的攻擊。[4][5]
- passkey 不夠：服務商只要允許客服憑弱證據改信箱，用戶端的登入強度就沒有作用。[1][2]
- 救援收太緊的代價：掉裝置的真用戶進不去；NIST 也承認救援通常較不便、可能要等。[3]

## 不確定之處

- SpawnPoiint 的交易編號怎麼外流：Sony 代表說「可能來自另一名客服」，仍在調查；內鬼說法未證實。[1]
- Sony 未公開回應盜帳號案；2026-12-22 寄出鼓勵設 passkey 的通知，未提及這些案例。[8]
- 卡號末幾碼、主機序號可過關，僅來自讀者回報。[2]
- NIST 指引針對美國聯邦系統，不約束 Sony。

## Sources

1. Notebookcheck, PlayStation says support may be leaking PSN account logins, 2026-12-20. https://www.notebookcheck.net/PlayStation-says-support-may-be-leaking-PSN-account-logins-after-YouTuber-suffers-hack.1483877.0.html
2. Numerama, Je me suis fait pirater mon compte PlayStation, 2025-12-23（2026-05-14 更新）. https://www.numerama.com/cyberguerre/2147695-je-me-suis-fait-pirater-mon-compte-playstation-et-jai-decouvert-un-enorme-probleme-de-securite-chez-sony.html
3. NIST SP 800-63B-4, §4.2 Account Recovery, 2025-07. https://pages.nist.gov/800-63-4/sp800-63b.html
4. Google Account Help, Sign in with a passkey instead of a password. https://support.google.com/accounts/answer/13548313
5. CISA AA23-320A, Scattered Spider, 2025-07-29 更新. https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a
6. Microsoft Security Blog, 2026-09-09. https://www.microsoft.com/en-us/security/blog/2026/09/09/passkey-themed-social-engineering-leads-identity-cloud-compromise/
7. PlayStation LifeStyle, 2026-05-19. https://www.playstationlifestyle.net/2026/05/19/playstation-account-hacking-issue-persists/
8. Digit, 2026-12-23. https://digit.in/news/gaming/playstation-users-beware-sony-reportedly-issues-security-warning-amid-account-hacking-concerns-check-details.html
