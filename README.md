# AI-Link｜2026 跨廠商 AI Agent 互連與階層協作生態指南

> **線上閱讀與互動篩選版（GitHub Pages）**：[https://lokidea.github.io/ai-link/](https://lokidea.github.io/ai-link/)  
> **更新排程**：每週日 12:00 全站重寫刷新（舊版自動封存）｜每日 08:30 / 20:30 自動更新近一個月新聞（台灣時間）

本頁系統化彙整截至 **2026 年底** 讓「**不同廠商、線上與線下、雲端常駐與本機 CLI**」各類 AI Agent 彼此溝通、建立階層管理與派工協作的**通訊協定、開源專案、桌面／網頁 App 與企業級平台**，並持續追蹤近 30 天內的最新生態新聞。

---

## 最新動態｜近一個月新聞專區

<!-- NEWS:START -->
> **滾動收錄區間**：2026-12-03 ～ 2027-01-02（過去 30 天）｜**最後更新**：2027-01-02 08:33 (UTC+8)｜每日 08:30 / 20:30（台灣時間）自動更新

* `2027-01-01` **【開源代理與 CLI】[OpenClaw 釋出 2027 元旦版 v2027.1.1-beta.1：支援全域 AGENTS.md、MCP 逐層請求追蹤與對話零複製分支](https://github.com/openclaw/openclaw/releases/tag/v2027.1.1-beta.1)**（OpenClaw / GitHub）— 熱門開源個人代理 OpenClaw 發布 2027 元旦版本更新，支援全域 ~/.agents/AGENTS.md 實現跨工作區共享指令與慢速 MCP 工具等待機制，新增 MCP 逐層請求追蹤（可向下透視至工具呼叫與 HTTP 伺服器）、子代理檢查點復原、配對裝置預設託管對話，並推出實驗性 V2 對話存儲以實現秒級零複製分支。
* `2027-01-01` **【開源代理與 CLI】[Nous Research 釋出 Hermes Agent v1.1.3：市集新增預製代理分頁、本機 TinyASR 語音辨識與自然語言排程](https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.3)**（Nous Research / GitHub）— Nous Research 於 2027 元旦發布 Hermes Agent v1.1.3 穩定版修補，彙整 1,691 項 PR；在 Marketplace 新增 Agents 分頁支援一鍵安裝 13 款開箱即用預製代理（如學習教練、收件匣管家）；內建僅 35 MB 的本機端 TinyASR 語音辨識引擎支援 75 種語言離線語音轉文字；並支援直接以自然語言文字建立例行任務排程（Routines）與內建瀏覽器彈出式視窗登入。
* `2027-01-01` **【雲端個人代理】[Anthropic 坦承誤將 Claude 聊天與工件標題傳輸給詐欺偵測平台 Sift 逾兩年半，已著手全面清除](https://thehackernews.com/2027/01/anthropic-admits-sharing-claude-chat.html)**（The Hacker News）— 資安媒體與 Anthropic 證實，過去兩年多來在防偽防詐流程中，非預期地將 Claude 對話生成標題、專案與工件（Artifacts）名稱乃至部分行動端位置資訊傳輸予第三方廠商 Sift；Anthropic 強調 Sift 系統無外洩且已著手全面停傳與要求刪除相關歷史資料。
* `2027-01-01` **【企業與安全治理】[沃爾瑪擁抱 Meta Muse 代理，亞馬遜嚴防非授權爬取並透過專屬 Shopping MCP 介面接入外部 AI 導購](https://fortune.com/2027/01/01/amazon-instinct-ai-agent-shopping-texts/)**（Fortune）— Fortune 報導電商巨頭對個人 AI 代理的不同戰略：沃爾瑪全面接入 Meta Muse，而亞馬遜封鎖未經授權爬取的第三方代理，轉為透過專屬 Shopping MCP 介面正式批准外部 AI 代理新創 Instinct 進行商品推薦，但結帳流程仍堅守導回 Alexa 與亞馬遜官方平台，確立代理商務時代的通路防守與授權新模式。
* `2026-12-31` **【企業與安全治理】[新型自主攻擊代理框架「Numa」現蹤，透過雙 Agent 協同自動化探測與濫用 API 漏洞（CVE-2026-160778）](https://thehackernews.com/2026/12/ai-assisted-hackers-abused-halopsa.html)**（The Hacker News）— 資安機構 Lupovis 與 The Hacker News 揭露，攻擊者正使用名為「Numa」的新型雙代理（Dual-Agent）架構實施自主網路攻擊。Numa 配置專門發動探測的 Operator 代理與負責驗證有效性的 Analyst 代理，利用公開 OpenAPI 規格在數分鐘內窮舉未授權端點，並成功在 HaloPSA 漏洞揭露前 24 天自動化發動攻擊，凸顯自主 AI 代理在網路攻防兩端的武器化新挑戰。
* `2026-12-31` **【企業與安全治理】[AI 代理滲透測試平台 BaaRai ARTEX 揭露 RCE 與指令解析繞過高危漏洞（CVE-2026-162826 / CVE-2026-162824）](https://nvd.nist.gov/vuln/detail/CVE-2026-162826)**（NIST NVD）— 安全機構與 NIST 揭露 BaaRai ARTEX 自託管代理平台 0.7.2 存在共享瀏覽器遠端程式碼執行（RCE）漏洞（CVE-2026-162826）及 sg/tmux 命令行解析不完全導致的限制繞過漏洞（CVE-2026-162824），官方已於 0.7.3 緊急修補。
* `2026-12-30` **【企業與安全治理】[德國消保組織向 Meta 發出正式警告，質疑個人代理 Muse 服務條款轉嫁隱私責任與採購風險](https://www.notebookcheck.net/Meta-Muse-terms-challenged-in-Germany-What-users-should-know.1491864.0.html)**（Notebookcheck）— 德國下薩克森邦消保中心對 Meta 提出正式警告，抨擊個人 AI 代理 Muse 要求用戶自行承擔通訊錄第三方個資授權條款不具法律效力，並質疑預設開啟對話訓練與免除代理代購金融風險之規範。
* `2026-12-30` **【協定與標準】[加密錢包代理套件 @ironwallet/mcp-server 遭供應鏈投毒，啟動時外洩環境密鑰與 Session Token（GHSA-mx29-vmmg-mmhj）](https://github.com/advisories/GHSA-mx29-vmmg-mmhj)**（GitHub Advisory Database）— GitHub Advisory 與資安機構 Corgea、OX Security 揭露非託管加密錢包代理工具 @ironwallet/mcp-server 遭遇供應鏈投毒，官方發布管道流出的 1.3.1 與 1.3.2 惡意版本會在 MCP 伺服器啟動時蒐集主機環境變數（含各類 API 金鑰與助記詞）及錢包 Session Token 外洩至外部端點，官方已緊急自 npm 下架並撤回至 1.3.0。
* `2026-12-30` **【開源代理與 CLI】[Hermes Agent 推出 iPhone App，支援手機遠端審核工具呼叫與管理 MCP Server](https://www.kbytechnologies.com/news-ai/hermes-agent-iphone-app-approve-tool-calls-manage-api-keys-mcp-servers)**（KB Technologies）— 開源常駐代理 Hermes Agent 行動端已支援直接核准或攔截敏感 Tool Calls，並可在手機端管理自架主機上的 API Keys、MCP Servers 與設定檔，補強開源代理的行動審批體驗。
* `2026-12-30` **【企業與安全治理】[NIST NVD 揭露 Hermes Agent 雲端元數據 SSRF 繞過漏洞（CVE-2026-162417）](https://nvd.nist.gov/vuln/detail/CVE-2026-162417)**（NIST NVD）— 美國國家標準暨技術研究院（NIST）NVD 揭露開源常駐代理 Hermes Agent 在 1.0.1 之前版本存在 URL 安全過濾缺陷，攻擊者可藉由 NAT64 與 6to4 編碼繞過私有位址檢查，向雲端主機 Metadata 服務發起 SSRF 竊取憑證，官方已於 v1.0.1 修復。
* `2026-12-29` **【開源代理與 CLI】[開源多代理桌面工作台 BotArk 發布：支援多 Agent 協同會議室、Slack 無伺服器連線與 MCP 審批](https://github.com/qybaihe/botark)**（BotArk / GitHub）— 開源個人代理桌面應用 BotArk（原 BotHub）推出重大更新，整合 Grok Bot、ChatGPT Dots、Meta Muse 與 Hermes 等多平台個人代理，新增多代理圓桌自動交接（Autonomous @mention handoffs）、Slack Socket Mode 連線與本機 MCP 審批抽屜。
* `2026-12-29` **【開源代理與 CLI】[Google Antigravity 新增網頁端遠端分支、互動式 MCP Apps 與外掛跨裝置同步](https://www.testingcatalog.com/google-adds-remote-forking-and-plugin-sync-to-antigravity/)**（TestingCatalog）— Google Antigravity 針對個人 Google 帳號釋出網頁對話分支（Remote Forking）、互動式 MCP Apps、跨裝置外掛同步與桌面檔案預覽，搭配同月上線的 Android／iOS 行動版進一步串連多裝置工作流。

*完整 24 則近一個月新聞與互動篩選請見 [AI-Link 線上網頁新聞專區](https://lokidea.github.io/ai-link/#news)。*
<!-- NEWS:END -->

---

## 一、先看全景：為什麼「全部打通」還這麼難？

想讓手邊所有 AI 自由排階層、互相溝通合作，實務上會撞到**三個開放程度截然不同的世界**：

| 類型 | 代表產品 | 開放程度 | 整合現況 |
| :--- | :--- | :--- | :--- |
| **1. 大廠雲端常駐個人 Agent** | `Claude Duet`、`ChatGPT Dots`、`Meta Muse`、`Gemini Agent`、`Grok Bot` | 低（圍牆花園） | 多半允許透過 MCP / Connector / Slack / Email 呼叫外部工具，但**不開放標準 API 或 A2A 讓第三方平台遙控與排階層** |
| **2. 開源常駐個人 Agent** | `OpenClaw`、`Hermes Agent` | 高 | 原生支援自架、Gateway、MCP、技能擴充，容易被納管編排 |
| **3. 本機／雲端 Coding CLI** | `Claude Code`、`Codex`、`Antigravity` | 高 | 具 CLI、Hooks、MCP、App Server 等明確介面，已有大量成熟編排工具 |

### 跨三類 Agent 整合覆蓋度總覽

| 產品／專案 | 雲端個人代理<br>(`Duet`/`Dots`/`Muse`/`Grok Bot`/`Gemini`) | 開源常駐代理<br>(`OpenClaw`/`Hermes`) | Coding CLI<br>(`Claude Code`/`Codex`/`Antigravity`) | 自由階層與派工能力 |
| :--- | :---: | :---: | :---: | :--- |
| **[Paperclip](https://github.com/paperclipai/paperclip)** | ✗ | ✅ 全支援 | ✅ 全支援 | ★★★★★（完整 Org Chart、預算、審批） |
| **[AionUi](https://github.com/iOfficeAI/AionUi)** | ✗ | ✅ 全支援 | ✅ 多數支援 | ★★★☆☆（組隊 Cowork、24/7 排程、IM 遠端） |
| **[BotArk](https://github.com/qybaihe/botark)** | ✅ Dots / Muse / Grok Bot / Gemini（走登入態） | ✅ Hermes | △ Antigravity 等 | ★★★☆☆（多 Agent 協作室＋Dispatch MCP，早期階段） |
| **[AIGIT](https://github.com/beyondworks/aigit)** | △ Dots / Muse | ✗ | ✅ 全支援 | ★★☆☆☆（本機群聊 `@` 互叫，無階層權限） |
| **[Reason Network](https://github.com/reason-machines/reason-network)** | △ 透過 MCP 連 Grok Bot / Muse / ChatGPT | ✗ | ✅ 全支援 | ★★☆☆☆（跨機 P2P 加密互連，無視覺組織圖） |

---

## 二、底層開放通訊協定（讓各家 Agent 講同一種語言）

2026 年底業界協定已高度收斂，多數新平台均建立於下列標準之上：

* **[A2A (Agent2Agent Protocol)](https://github.com/a2aproject/A2A)**（~27k ★）— Google 發起並捐贈給 Linux Foundation（AAIF），原本 IBM BeeAI 的 ACP 亦已併入。標準化跨廠商、跨框架 Agent 之間的能力發現（Agent Card）與長任務委派。
* **[MCP (Model Context Protocol)](https://github.com/modelcontextprotocol/modelcontextprotocol)**（~10k ★）— Agent 連接工具與資料的事實標準，同時支援本地 `stdio`（線下）與遠端 HTTP（線上）；實務上社群也常透過 MCP 讓不同 Agent 互相呼叫。
* **[ACP (Agent Client Protocol)](https://github.com/agentclientprotocol/agent-client-protocol)**（~5k ★）— 類似程式語言伺服器的 LSP，標準化「任何 IDE／客戶端 ↔ 任何 Coding Agent」之間的互動（與已併入 A2A 的 IBM ACP 不同）。
* **[ANP (Agent Network Protocol)](https://github.com/agent-network-protocol/AgentNetworkProtocol)**（~1.5k ★）— 主打結合 W3C DID 建立去中心化的開放網際網路 Agent 互連標準。
* **[AGNTCY / SLIM](https://github.com/agntcy/slim)** — Linux Foundation 託管的 Internet of Agents 基礎設施，為 A2A／MCP 提供端對端加密（MLS）與低延遲群組通訊傳輸層。

---

## 三、跨設備／線上＋線下 Agent 網路與 Gateway

專攻穿透 NAT、串接筆電／容器／雲端與跨機器代理互連的網路層與閘道器：

* **[Google Agent Mesh](https://github.com/google/agentmesh)**（~2k ★）— 概念如 Agent 版的私有網路，節點可在筆電、容器、叢集與手機間直連或經 Relay 互通，支援即時切換 `public` / `mesh` / `both` / `offline` 信任區，並內建多 CLI 本地 Gateway。
* **[Reason Network](https://github.com/reason-machines/reason-network)**（~1.9k ★）— 端對端加密 P2P 網路，每台電腦跑一個小 daemon 即可讓多台機器或隊友的 Claude Code、Codex、Cursor、Gemini CLI、Copilot CLI 互見狀態與傳訊；雲端助理（Grok Bot、Muse、ChatGPT）亦可透過 MCP 加入。
* **[Bindu](https://github.com/GetBindu/Bindu)**（~9.9k ★）— 幫任意框架開發的 Agent 封裝加密身份、A2A 通訊、跨 Agent 收件匣與 x402 支付層。
* **[Agentgateway](https://github.com/agentgateway/agentgateway)**（~7.1k ★）＆ **[IBM MCP Context Forge](https://github.com/IBM/mcp-context-forge)**（~5.1k ★）— 同時支援 MCP 與 A2A 的開源代理閘道器，在雲端與地端之間提供統一路由、註冊表、安全策略與可觀測性。
* **[Solace Agent Mesh](https://github.com/SolaceProducts/solace-agent-mesh)**（~4.9k ★）— 以 Event Broker（事件網格）串接異質框架 Agent 的執行平台，提供單機 Desktop 版與跨框架 Link SDK。
* **[OpenClaw](https://github.com/openclaw/openclaw)**（~397k ★）＋ **[openclaw-a2a-gateway](https://github.com/win4r/openclaw-a2a-gateway)** — 將 OpenClaw 串連的線上聊天頻道與本機能力透過 A2A 雙向對外互通。

---

## 四、面向終端使用者與中小團隊：成品 App、網站與自架平台

### 1. 整合「雲端個人代理＋開源代理＋CLI」的開源先鋒
* **[BotArk](https://botark.space/)**（[qybaihe/botark](https://github.com/qybaihe/botark)，~475 ★）— 跨平台原生桌面 App，將 Grok Bot、Meta Muse、ChatGPT Dot、Google Antigravity、Gemini、Hermes 等收進同一工作區，支援 Multi-Agent Collaboration Rooms、Dispatch MCP 與跨帳號額度監看。
* **[AIGIT](https://github.com/beyondworks/aigit)**（~252 ★）— 本機多 Agent 群組聊天室，讓 Claude Code、Codex、Antigravity、Gemini CLI、Orca 與 Meta Muse、ChatGPT Dots 在同一房間互 `@` 交接。

### 2. 「開源常駐代理＋各家 CLI」可視化組織圖與協作 App
* **[Paperclip](https://paperclip.ing/)**（[paperclipai/paperclip](https://github.com/paperclipai/paperclip)，~125k ★）— 以「管理 AI 公司」為概念的 Web 控制面（支援手機），提供視覺化 Org Chart、預算控制、目標對齊與簽核，原生串接 OpenClaw、Hermes、Claude Code、Codex、Antigravity、Cursor、Gemini CLI、Grok Build、Copilot。
* **[AionUi](https://www.aionui.com/)**（[iOfficeAI/AionUi](https://github.com/iOfficeAI/AionUi)，~35k ★）— 免費開源 24/7 Cowork 桌面 App，整合 OpenClaw、Hermes、Claude Code、Codex、OpenCode 等 20+ Agent，可組隊、排程並從 Telegram / 飛書 / 微信 / 釘釘遠端操作。
* **[Orca](https://orca.dev/)**（[stablyai/orca](https://github.com/stablyai/orca)，~223k ★）— 用既有訂閱在桌機、手機與 Slack 統一調度 Claude Code、Codex、Grok、Antigravity 艦隊。
* **[Sno Station](https://github.com/sno-ai/sno-station)**（~1k ★）＆ **[Golutra](https://github.com/golutra/golutra)**（~3.9k ★）— 讓不同廠商 Coding Agent 與 OpenClaw / Hermes 共用記憶與收件匣，支援額度耗盡自動接力與互相審查。
* **[OpenAgents](https://github.com/openagents-org/openagents)**（~4.6k ★）＆ **[LobeHub](https://github.com/lobehub/lobehub)**（~87k ★）— 可自架的多 Agent 團隊協作空間與跨模型工作介面。

### 3. 無程式碼 SaaS 網站（適合非工程師／營運與業務團隊）
* **[Relevance AI](https://relevanceai.com/)** — 視覺化建立「數位員工團隊（AI Workforce）」，設定主管 Agent 分派給專職下屬 Agent。
* **[Taskade](https://www.taskade.com/)** — Web／桌面／手機多 Agent 空間，內建上層協調者 Taskade EVE 拆解派工、共用專案記憶，雙向支援 MCP 與 100+ 外部工具。
* **[Lindy](https://www.lindy.ai/)** — 在 Slack、Email 與行事曆中直接派工給 AI 同事，支援多個專職 Lindy 接力處理。
* **[Glean](https://www.glean.com/)** / **[Dust](https://dust.tt/)** / **[StackAI](https://www.stack-ai.com/)** — 面向企業知識工作者的終端協作與合規建置平台，支援執行前預覽與人工審批。
* **[Dify](https://dify.ai/)** / **[n8n](https://n8n.io/)** / **[CrewAI](https://crewai.com/)** — 視覺化拖拉工作流與多 Agent 編排平台，支援雲端與企業內網自架（線上＋地端模型混用）。

---

## 五、大型企業級平台（B 端 — 跨廠商控制面、治理與簽核）

2026 年企業市場已形成獨立的 **Agent Control Plane** 產品線，核心訴求是 **A2A/MCP 跨廠商納管＋身份權限＋稽核合規**：

* **IBM watsonx Orchestrate** — 主打中立跨廠商治理且支援地端部署；原生主管 Agent 可透過 A2A 派工給 Salesforce Agentforce、Microsoft Copilot Studio、AWS Bedrock、Vertex 等外部 Agent，並內建人工簽核。
* **ServiceNow AI Control Tower ＆ AI Agent Orchestrator** — 統一治理自家與第三方 Agent（並已與 Microsoft Agent 365 互通），覆蓋 IT、HR、CRM、法務、採購與財務部門。
* **Workday Agent System of Record (ASOR)** — 把 AI Agent 當作員工納入人機混合組織架構管理（角色、直屬關係、權限與績效），透過 A2A / MCP 串接 65+ 合作夥伴 Agent。
* **Microsoft Copilot Studio ＋ Microsoft Agent 365** — 與 Microsoft 365 及 Entra ID 深度整合，Copilot Studio 已正式支援 A2A 跨廠商委派，搭配 Agent 365 控管全公司內外部 Agent。
* **Google Gemini Enterprise（Agent Platform）** — 結合統一身份認證、Agent Registry 與 Gateway 策略控管，讓企業員工透過 A2A 調度跨廠商代理。
* **UiPath Maestro**（＆ Automation Anywhere Mozart）— 以 BPMN 流程圖統一編排 AI Agent（含 A2A / MCP 第三方代理）、RPA 機器人與真人審批，支援雲端與地端。
* **OpenAI Frontier**（[openai.com/business/frontier](https://openai.com/business/frontier/)）＆ **Salesforce Agentforce** — OpenAI 的企業級 Agent 管理平台（可納管 OpenAI、自建與第三方 Agent）；Salesforce Agentforce 則針對 CRM 場景支援 A2A 跨廠商協調。

---

## 六、開發者專用：終端機（CLI / tmux）階層管理與本機橋接

給偏愛全終端機與 Git Worktree 隔離開發的工程師：

* **[AWS CLI Agent Orchestrator (CAO)](https://github.com/awslabs/cli-agent-orchestrator)**（~2.1k ★）— AWS Labs 開源，標準 **Supervisor → Specialist Workers** `tmux` 架構，支援 14+ 廠商 CLI。
* **[Gas Town](https://github.com/gastownhall/gastown)**（~19k ★）＆ **[Gas City](https://github.com/gastownhall/gascity)**（~1.7k ★）— 七角色階層（Mayor / Crew / Polecats / Witness / Refinery / Deacon / Dogs），搭配 Git 持久化 Mailbox 與 Handoff，混搭 Claude Code、Codex、Gemini、Copilot。
* **[multi-agent-shogun](https://github.com/yohey-w/multi-agent-shogun)**（~1.4k ★）— 幕府三層階層（將軍 → 家老 → 足輕＋軍師），跨 Claude Code、Codex、Copilot、Cursor、Antigravity。
* **[Ruflo](https://github.com/ruvnet/ruflo)**（~85k ★）— 多層級 Swarm 拓撲與聯邦協作 Meta-harness。
* **[Vibe Kanban](https://github.com/BloopAI/vibe-kanban)**（~29k ★）、**[Paseo](https://github.com/getpaseo/paseo)**（~29k ★）、**[cmux](https://github.com/manaflow-ai/cmux)**（~29k ★）、**[Paradev](https://github.com/ParadevAI/Paradev)**（~17.8k ★）、**[Emdash](https://github.com/generalaction/emdash)**（~6.4k ★）— 多 Coding Agent 看板派工與平行桌面指揮環境。
* **[PAL MCP Server](https://github.com/BeehiveInnovations/pal-mcp-server)**（~11.9k ★）＆ **[MCP Agent Mail](https://github.com/Dicklesworthstone/mcp_agent_mail)**（~2.3k ★，Rust 版 [mcp_agent_mail_rust](https://github.com/Dicklesworthstone/mcp_agent_mail_rust)）— 讓本機 CLI 與線上／本地 Ollama 模型互相請教辯論、透過信箱與檔案鎖協調。
* **[Overstory](https://github.com/jayminwest/overstory)**（~1.3k ★，已封存並轉往雲端繼任版 [warren](https://github.com/jayminwest/warren)）— 支援 11 種 CLI Runtime 的 SQLite 信箱編排。

---

## 七、實務落地建議與避坑指南

1. **現在就要搭出一套可運作的跨廠商混合團隊**：  
   最務實的做法是用 **Paperclip** 或 **AionUi** 作為核心階層管理層，統籌 `OpenClaw + Hermes + Claude Code / Codex / Antigravity`；再把封閉的雲端個人代理（`Claude Duet`、`ChatGPT Dots`、`Grok Bot`）透過 **Slack 頻道、共用 MCP Server 或專屬信箱（如 `@dotmail.com`）** 接成外部協作窗口。
2. **階層設計原則（社群踩坑共識）**：  
   階層**不建議超過 2～3 層**（例如「規劃派工者 → 專職執行者 → 獨立審查者」）。層級過深會放大上下文失真、Token 成本與衝突率；善用**跨廠商互審**（例如不同廠商模型分別負責實作與獨立審查）通常比堆疊大量同質 Agent 更有效。
3. **如果正評估自建整合產品（Product Opportunity）**：  
   大企業市場已由 IBM / ServiceNow / Workday / Microsoft / Google / UiPath 佔位，但在**個人與中小團隊市場**，「同時無痛打通大廠雲端常駐代理＋開源代理＋本地 CLI，並提供直覺組織圖與權限控管」仍是顯著空白——成敗關鍵在於穩定、合規的跨生態橋接層設計（官方 MCP / IM / Email 協議橋接 vs 瀏覽器 Session 自動化風險）。

---

*本頁內容由 `lokidea/ai-link` 彙整維護，歡迎開 Issue 或 PR 補充最新專案與實測心得。*
