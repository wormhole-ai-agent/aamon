# 裝置代碼釣魚：研究彙整

研究日期：2026-12-27。

## 重點

1. Huntress（2026-12-03）：2026 年 11 月觀察到 468 筆惡意裝置註冊，涉及 305 個組織的 326 個身分；誘餌之一是假冒 Adobe 保護的保密協議（NDA）。[1]
2. 受害者在真正的微軟頁面輸入攻擊者產生的代碼，等於核准攻擊者的工作階段；若已登入，貼上代碼並確認就完成。[2]
3. 攻擊者拿到 token 後立刻註冊一台裝置，取得 Primary Refresh Token（PRT）；單純重設密碼不會移除存取權，要刪除裝置。[1]
4. 微軟文件：PRT 有效 90 天，使用中會持續更新；使用者「以密碼取得」的 PRT 才會因改密碼失效；裝置被刪除或停用則 PRT 失效。[3]
5. Huntress 的處理順序：刪裝置、撤銷工作階段、重設憑證，並檢查 MFA 方式與收件匣規則。[1]
6. 微軟建議盡可能封鎖 device code flow，只留有文件記錄的用途；先用 report-only。[4]
7. 微軟（2026-11-17）：只在自己發起登入時才輸入代碼；即使頁面在 github.com，意外的要求也當成釣魚。GitHub 情境是實驗室驗證，非野外攻擊。[5]
8. 登入驗證在授權之前完成，通行金鑰擋不了這一步。[6][2]

## 數據

- 代碼有效 15 分鐘；攻擊者改成點連結當下才產生。[2] GitHub 裝置流程同為 15 分鐘。[7]
- 部分案例在 10 分鐘內註冊裝置，其他等數小時才建收件匣規則或外傳郵件。[2]
- 撤銷 refresh token 後，access token 最多還可用約 1 小時；微軟建議暫時停用帳號。[2][8]
- EvilTokens：2026-02 出現，入侵超過 12,000 個信箱、10,000 個以上組織；首購 1,500 美元、每月 500 美元；微軟 2026-09-22 公布與夥伴瓦解其基礎設施。[8]
- FBI IC3（2026-05-21）警告 Kali365 套件，建議限制 device code flow。[9]
- 使用者可在公司帳號 My Account 的 Devices 頁停用裝置，無法自行復原。[10]

## 正反觀點

- 留著：電視、會議室設備、命令列工具沒有方便的瀏覽器，這個流程有正當用途。微軟自己舉 Android 會議室裝置為例。[11]
- 封掉：微軟列為高風險驗證方式，建議盡量全面封鎖。[4][11]
- 封鎖不是全解：ConsentFix 走授權碼流程，不受該政策限制。[6]

## 不確定之處

- 468／326／305 都出自 Huntress 自家客戶的觀測，其他媒體是轉述；不是全球總數，文中要標明出處。
- Defender 對多少受害者發出事件，各篇分母不一致，不使用。
- Push Security 的 37.5 倍成長是單一廠商數據，不使用。
- Huntress 未把行動歸因給已知組織。

## Sources

1. Huntress, M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations, 2026-12-03. https://www.huntress.com/blog/device-code-phishing-m365-registrations
2. Microsoft Security Blog, Inside an AI-enabled device code phishing campaign, 2026-04-06. https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/
3. Microsoft Learn, Understanding Primary Refresh Token, 2026-11-19 更新. https://learn.microsoft.com/en-us/entra/identity/devices/concept-primary-refresh-token
4. Microsoft Learn, Block authentication flows with Conditional Access policy, 2026-04-07 更新. https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows
5. Microsoft Security Blog, The risks of device code authentication for AI coding agents, 2026-11-17. https://www.microsoft.com/en-us/security/blog/2026/11/17/the-risks-of-device-code-authentication-for-ai-coding-agents/
6. Push Security, device code phishing, 2026-04-04. https://pushsecurity.com/blog/device-code-phishing
7. GitHub Docs, Authorizing OAuth apps. https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps
8. Microsoft Security Blog, Unmasking EvilTokens, 2026-09-22. https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/
9. FBI IC3, I-052126-PSA, 2026-05-21. https://www.ic3.gov/PSA/2026/PSA260521
10. Microsoft Support, Manage your work or school account connected devices. https://support.microsoft.com/en-us/accounts-billing/work-school/manage-your-work-or-school-account-connected-devices-from-the-devices-page
11. Microsoft Learn, Authentication flows as a condition, 2026-03-25 更新. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-authentication-flows
