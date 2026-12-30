/**
 * AI-Link — Interactive Catalog, Filtering, Theme Toggle & Scrollspy
 * Curated snapshot of the cross-vendor AI Agent ecosystem (Dec 2026)
 */

const CATEGORIES = [
  { id: "all", label: "全部" },
  { id: "cloud-bridge", label: "雲端個人代理橋接" },
  { id: "oss-workspace", label: "開源代理＋CLI 協作 App" },
  { id: "enterprise", label: "大型企業 B 端總控台" },
  { id: "saas", label: "無程式碼 SaaS 團隊" },
  { id: "protocol", label: "底層通訊協定" },
  { id: "mesh", label: "跨網／線上線下網路" },
  { id: "cli", label: "終端機 CLI 階層編排" },
];

const PROJECTS = [
  // === 雲端個人代理橋接 ===
  {
    name: "BotArk",
    url: "https://github.com/qybaihe/botark",
    category: "cloud-bridge",
    metric: "~475 ★ · 桌面 App",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "跨平台原生桌面工作區，將 Grok Bot、Meta Muse、ChatGPT Dot、Google Antigravity、Gemini 與開源 Hermes 收進同一個介面，內建 Multi-Agent Collaboration Rooms 自動交接與 Dispatch MCP。",
    limit: "透過獨立沙盒瀏覽器登入態／Cookie 驅動封閉代理，非官方 API，需留意平台改版與帳號風控；目前未完整涵蓋 Claude Duet 與 OpenClaw。",
    tags: ["Grok Bot", "Meta Muse", "ChatGPT Dots", "Gemini", "Antigravity", "Hermes", "MCP"],
  },
  {
    name: "AIGIT",
    url: "https://github.com/beyondworks/aigit",
    category: "cloud-bridge",
    metric: "~252 ★ · 本機 Web",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "本機多 Agent 群組聊天室，把 Claude Code、Codex、Antigravity、Gemini CLI、Orca 與 Meta Muse、ChatGPT Dots 拉進同一個房間，用 @ 互相對話與交接任務。",
    limit: "屬於扁平群聊而非組織階層管理；CLI 工具需由使用者先帶入房間，無法由系統主動喚醒。",
    tags: ["Claude Code", "Codex", "Antigravity", "Meta Muse", "ChatGPT Dots", "Orca"],
  },
  {
    name: "Reason Network",
    url: "https://github.com/reason-machines/reason-network",
    category: "cloud-bridge",
    metric: "~1.9k ★ · P2P 網路",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "端對端加密的 P2P Agent 網路。每台電腦執行一個輕量 daemon 即可讓多台裝置與隊友的 Claude Code、Codex、Cursor、Gemini CLI、Grok CLI 互傳訊息；雲端助理（Grok Bot、Muse、ChatGPT）亦可透過 MCP 加入。",
    limit: "定位為跨裝置點對點通訊層，不提供視覺化組織圖或審批派工介面。",
    tags: ["Grok Bot", "Meta Muse", "ChatGPT", "Claude Code", "Codex", "MCP", "P2P"],
  },

  // === 開源代理＋CLI 協作 App ===
  {
    name: "Paperclip",
    url: "https://github.com/paperclipai/paperclip",
    category: "oss-workspace",
    metric: "~125k ★ · Web / 手機",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "以「管理一家 AI 公司」打造的開源控制面。直接建立組織架構圖（Org Chart）、設定預算與人工簽核，原生支援 OpenClaw、Hermes（含 Gateway）、Claude Code、Codex、Antigravity、Cursor、Gemini CLI、Grok Build 與 Copilot。",
    limit: "不直接支援納管 Claude Duet、ChatGPT Dots、Meta Muse 等封閉雲端個人代理。",
    tags: ["Org Chart", "OpenClaw", "Hermes", "Claude Code", "Codex", "Antigravity", "預算控管"],
  },
  {
    name: "AionUi",
    url: "https://github.com/iOfficeAI/AionUi",
    category: "oss-workspace",
    metric: "~35k ★ · 跨平台桌面 App",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "免費開源 24/7 Cowork 桌面 App，免複雜設定即可整合 OpenClaw、Hermes、Claude Code、Codex、OpenCode 等 20+ 種 Agent，支援組隊協作、排程與透過 Telegram / 飛書 / 微信 / 釘釘遠端派工。",
    limit: "聚焦本機與開源／API Agent，無法直接操作大廠封閉雲端常駐個人代理。",
    tags: ["OpenClaw", "Hermes", "Claude Code", "Codex", "Cowork", "IM 遠端"],
  },
  {
    name: "Orca",
    url: "https://github.com/stablyai/orca",
    category: "oss-workspace",
    metric: "~223k ★ · 桌機 / 手機",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "用你原本的訂閱在桌機、手機與 Slack 統一運行一批 Coding Bots（支援 Claude Code、Codex、Grok、Antigravity 等），可派發 PR 任務並在需要人工介入時即時通知。",
    limit: "核心偏向工程與開發工作流，非一般行政或生活消費代理整合。",
    tags: ["Claude Code", "Codex", "Grok", "Antigravity", "Slack", "Mobile"],
  },
  {
    name: "Sno Station",
    url: "https://github.com/sno-ai/sno-station",
    category: "oss-workspace",
    metric: "~1k ★ · 本機小隊",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "將 Claude Code、Codex、Cursor、Antigravity CLI、Hermes 與 OpenClaw 編成同一支小隊，共用記憶與收件匣，做到一家額度用完由另一家無縫接手並互相 Code Review。",
    limit: "偏本機長駐小隊協作，尚無跨公司級組織權限治理。",
    tags: ["OpenClaw", "Hermes", "Claude Code", "Codex", "Antigravity", "額度接力"],
  },
  {
    name: "Golutra",
    url: "https://github.com/golutra/golutra",
    category: "oss-workspace",
    metric: "~3.9k ★ · 工作區",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "將 Codex、Claude Code 與 OpenClaw 整合為統一的平行任務編排與長時工作流平台，提供集中化的 AI 生產力工作區。",
    limit: "主要圍繞 OpenClaw、Claude Code 與 Codex 生態。",
    tags: ["OpenClaw", "Claude Code", "Codex", "長時工作流"],
  },
  {
    name: "OpenAgents",
    url: "https://github.com/openagents-org/openagents",
    category: "oss-workspace",
    metric: "~4.6k ★ · Web 協作空間",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "開源的人機混合協作工作區（可自架），讓 Claude Code、Codex 與既有 Agent 在同一個討論串裡協作、共用瀏覽器與團隊知識庫，並在發布前請求人工核准。",
    limit: "以討論串協作為主，階層審批結構較輕量。",
    tags: ["Claude Code", "Codex", "Shared Browser", "Self-Host"],
  },
  {
    name: "LobeHub",
    url: "https://github.com/lobehub/lobehub",
    category: "oss-workspace",
    metric: "~87k ★ · Web / App",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "面向一般使用者與團隊的開源跨模型協作平台，可在既有聊天環境中加入多位 Super-Agents，自由混搭 OpenAI、Claude、Gemini 與地端 Ollama 模型。",
    limit: "主要以 LLM API 與外掛能力為基礎，非直接遙控獨立成品個人代理。",
    tags: ["Multi-Model", "Ollama", "MCP", "Super-Agents"],
  },
  {
    name: "Switch",
    url: "https://github.com/sandbox-quantum/switch",
    category: "oss-workspace",
    metric: "~5.6k ★ · IM 協作",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "把 Claude Code、Codex、Antigravity、Cursor、Copilot 或自建 Agent 直接變成 Slack、Teams、Discord、Telegram 裡的 AI 同事，並串接 GitHub、Jira、Linear、Notion 派工。",
    limit: "以通訊軟體為主要互動入口，需搭配既有專案工具管理階層流程。",
    tags: ["Slack", "Teams", "Jira", "Linear", "Claude Code", "Codex", "Antigravity"],
  },

  // === 大型企業 B 端總控台 ===
  {
    name: "IBM watsonx Orchestrate",
    url: "https://www.ibm.com/products/watsonx-orchestrate",
    category: "enterprise",
    metric: "企業商用 · 支援地端",
    openSource: false,
    selfHost: true,
    hierarchy: true,
    desc: "中立跨廠商的企業 Agent 單一控制面。原生主管 Agent 可將外部 Agent 納為協作者派工，支援透過 A2A 串接 Salesforce Agentforce、Microsoft Copilot Studio、AWS Bedrock、Vertex 與 OpenAI 相容端點，內建人工簽核。",
    limit: "企業授權門檻與費用高，部分跨雲自動發現功能僅限 SaaS 版。",
    tags: ["A2A", "MCP", "On-Premises", "人工簽核", "跨廠商治理"],
  },
  {
    name: "ServiceNow AI Control Tower",
    url: "https://www.servicenow.com/products/ai-control-tower.html",
    category: "enterprise",
    metric: "企業商用 · 治理總控台",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "企業級 AI 總控台與編排器，不限 Agent 建置來源（自家或第三方），統一管理 IT、HR、CRM、法務、採購與財務代理，並已與 Microsoft Agent 365 深度互通治理。",
    limit: "導入高度綁定 ServiceNow 平台與既有用量計費架構。",
    tags: ["AI Control Tower", "A2A", "Microsoft 365", "多部門治理"],
  },
  {
    name: "Workday Agent System of Record (ASOR)",
    url: "https://www.workday.com/",
    category: "enterprise",
    metric: "企業商用 · 人機組織圖",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "把 AI Agent 當成正式員工納入企業人機混合組織架構，定義角色、直屬關係、權限與績效指標，透過 Agent Gateway 以 A2A / MCP 串接 65+ 合作夥伴代理。",
    limit: "面向大型企業 HR／財務體系，中小團隊難以單獨採用。",
    tags: ["Org Chart", "A2A", "MCP", "人機混編", "65+ 夥伴"],
  },
  {
    name: "Microsoft Copilot Studio + Agent 365",
    url: "https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio",
    category: "enterprise",
    metric: "企業商用 · M365 生態",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "深度整合 Microsoft 365 與 Entra ID 企業身份。Copilot Studio 已正式支援 A2A 跨廠商多 Agent 委派派工，搭配 Agent 365 盤點、授權與合規管控全公司 Agent。",
    limit: "授權綁定 Microsoft 365 與點數制（Copilot Credits），跨出微軟生態優勢較弱。",
    tags: ["A2A", "MCP", "Entra ID", "Agent 365", "M365"],
  },
  {
    name: "Google Gemini Enterprise (Agent Platform)",
    url: "https://cloud.google.com/agentspace",
    category: "enterprise",
    metric: "企業商用 · GCP / Workspace",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "Google 企業級 Agent 統一入口與治理平台，為每個 Agent 配發 IAM / SPIFFE 身份，經由 Agent Gateway 執行策略控管，並透過 ADK 與 A2A 串接第三方廠商代理。",
    limit: "最適合已深度採用 Google Cloud 與 Google Workspace 的企業。",
    tags: ["A2A", "ADK", "Agent Gateway", "IAM Identity"],
  },
  {
    name: "UiPath Maestro",
    url: "https://www.uipath.com/platform/agentic-orchestration",
    category: "enterprise",
    metric: "企業商用 · 雲端／地端",
    openSource: false,
    selfHost: true,
    hierarchy: true,
    desc: "以標準 BPMN 流程圖統一編排 AI Agent（含透過 A2A / MCP 接入的第三方代理）、傳統 RPA 機器人與真人審批，兼具高合規稽核與地端部署彈性。",
    limit: "流程建模偏企業自動化與 RPA 思維，對輕量個人場景過重。",
    tags: ["BPMN", "A2A", "MCP", "RPA + Agent", "On-Premises"],
  },
  {
    name: "OpenAI Frontier",
    url: "https://openai.com/business/frontier/",
    category: "enterprise",
    metric: "企業商用 · 顧問銷售",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "OpenAI 2026 年推出的大型企業 Agent 管理平台，提供共享業務情境（CRM / ERP / 資料倉儲）、入職權限控管與可觀測性，並支援納管 OpenAI、自建與第三方 Agent。",
    limit: "目前主要針對大型企業採業務接洽制，尚未開放一般自助訂閱。",
    tags: ["Enterprise Governance", "Shared Context", "Third-Party Agents"],
  },

  // === 無程式碼 SaaS 團隊 ===
  {
    name: "Relevance AI",
    url: "https://relevanceai.com/",
    category: "saas",
    metric: "SaaS · 無程式碼",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "專攻銷售、研究與營運的數位員工團隊（AI Workforce）平台，透過視覺化介面設定 Manager Agent 指揮多名專職下屬 Agent，可混用多家 LLM 模型。",
    limit: "是在平台內以模型打造角色團隊，而非遙控你外部獨立訂閱的個人代理。",
    tags: ["Manager-Worker", "No-Code", "GTM / Ops", "Multi-Model"],
  },
  {
    name: "Taskade",
    url: "https://www.taskade.com/",
    category: "saas",
    metric: "Web / 桌機 / 手機 App",
    openSource: false,
    selfHost: false,
    hierarchy: true,
    desc: "面向一般使用者與小團隊的多 Agent 協作空間，由上層 Meta-Agent（Taskade EVE）拆解任務並派給不同專長的子 Agent，共用專案記憶且雙向支援 MCP 與 100+ 外部工具。",
    limit: "多 Agent 協作受限於 Taskade 工作區內部，無法直接接管外部雲端個人代理。",
    tags: ["Meta-Agent EVE", "MCP", "Shared Memory", "No-Code"],
  },
  {
    name: "Lindy",
    url: "https://www.lindy.ai/",
    category: "saas",
    metric: "SaaS · AI 同事",
    openSource: false,
    selfHost: false,
    hierarchy: false,
    desc: "對非工程師最直覺的「雇用 AI 同事」服務，直接在 Slack、Email、行事曆裡派工，也能讓多個專職 Lindy 依流程接力處理跨工具事務。",
    limit: "偏輕量個人與團隊助理工作流，階層權限模型相對簡單。",
    tags: ["Slack", "Email", "Calendar", "No-Code"],
  },
  {
    name: "Dify / n8n / CrewAI",
    url: "https://github.com/langgenius/dify",
    category: "saas",
    metric: "開源核心 · 可自架",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "三大視覺化與角色編排主力（Dify ~164k ★、CrewAI ~62k ★、n8n），支援雲端與企業內網自架，可自由混接雲端 API 與地端 Ollama 模型組出「主管→執行→審核」流程。",
    limit: "需要自行設計工作流節點與 Prompt，屬於建構平台而非開箱即用的個人代理聚合器。",
    tags: ["Visual Workflow", "Self-Host", "Ollama", "Role-Based"],
  },

  // === 底層通訊協定 ===
  {
    name: "A2A (Agent2Agent Protocol)",
    url: "https://github.com/a2aproject/A2A",
    category: "protocol",
    metric: "~27k ★ · Linux Foundation",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "Google 發起並進駐 Linux Foundation（AAIF）的跨廠商 Agent 通訊標準（原 IBM ACP 已併入）。透過 Agent Card 發現能力、協商模態並安全委派長任務。",
    limit: "屬於開發者與企業平台間的通訊標準，終端消費者產品尚未全面開放對外 A2A 入口。",
    tags: ["AAIF", "v1.0", "Agent Card", "跨框架標準"],
  },
  {
    name: "MCP (Model Context Protocol)",
    url: "https://github.com/modelcontextprotocol/modelcontextprotocol",
    category: "protocol",
    metric: "~10k ★ · Linux Foundation",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "Agent 連接工具與資料來源的通用標準，涵蓋本機 stdio（線下）與遠端 Streamable HTTP（線上）；實務上也是最常被社群拿來橋接不同 Agent 的共同語言。",
    limit: "原生設計是 Agent ↔ Tool，拿來做 Agent ↔ Agent 需額外處理非同步狀態與身份驗證。",
    tags: ["AAIF", "stdio", "Streamable HTTP", "工具標準"],
  },
  {
    name: "ACP (Agent Client Protocol)",
    url: "https://github.com/agentclientprotocol/agent-client-protocol",
    category: "protocol",
    metric: "~5k ★ · 編輯器協定",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "類似語言伺服器的 LSP，專門標準化「任何程式碼編輯器／客戶端 ↔ 任何 Coding Agent」的通訊協定，讓單一介面能無痛切換不同廠商引擎。",
    limit: "聚焦 IDE / Client 與 Coding Agent 之間，並非一般商業代理間的跨網協定。",
    tags: ["Editor ↔ Agent", "LSP 類比", "IDE 互通"],
  },
  {
    name: "ANP & AGNTCY SLIM",
    url: "https://github.com/agent-network-protocol/AgentNetworkProtocol",
    category: "protocol",
    metric: "開放網際網路基礎設施",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "ANP（~1.5k ★）以 W3C DID 打造去中心化 Agent 網路；Cisco 發起並交由 Linux Foundation 託管的 AGNTCY / SLIM 則為 A2A 與 MCP 提供 MLS 端對端加密與低延遲群組傳輸。",
    limit: "偏底層網路與安全傳輸基礎設施，主要供架構師與平台開發者採用。",
    tags: ["W3C DID", "SLIM", "MLS 加密", "Internet of Agents"],
  },

  // === 跨網／線上線下網路 ===
  {
    name: "Google Agent Mesh",
    url: "https://github.com/google/agentmesh",
    category: "mesh",
    metric: "~2k ★ · 私有 Agent 網路",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "幫 AI Agent 建立跨筆電、容器、叢集與手機的私有網路（可穿透 NAT 直連或經 Relay），支援即時切換 public / mesh / both / offline 信任區域與本地多 CLI Gateway。",
    limit: "重點在零信任網路互連與身份驗證，本身不含上層任務看板或組織圖。",
    tags: ["NAT 穿透", "Zero-Trust", "Offline Mode", "Local Gateway"],
  },
  {
    name: "Agentgateway & IBM MCP Context Forge",
    url: "https://github.com/agentgateway/agentgateway",
    category: "mesh",
    metric: "~7.1k / ~5.1k ★ · 雙協定閘道",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "同時支援 MCP 與 A2A 的開源 Agent Proxy／Gateway，負責在雲端與地端代理之間提供統一路由、註冊表、安全護欄與可觀測性。",
    limit: "屬於基礎設施控制層，需要開發或運維團隊部署與串接。",
    tags: ["MCP + A2A", "Proxy", "Guardrails", "Observability"],
  },
  {
    name: "Bindu",
    url: "https://github.com/GetBindu/Bindu",
    category: "mesh",
    metric: "~9.9k ★ · Agent Internet",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "透過單一函式包裝，讓任何框架（LangChain、CrewAI、Agno 或自寫）的 Agent 立刻具備加密身份、A2A 通訊、類 Gmail 收件匣與 x402 支付能力。",
    limit: "面向自開發 Agent 的聯網層，非現成消費端代理整合工具。",
    tags: ["A2A", "Inbox", "DID Identity", "x402"],
  },
  {
    name: "Solace Agent Mesh",
    url: "https://github.com/SolaceProducts/solace-agent-mesh",
    category: "mesh",
    metric: "~4.9k ★ · Event Mesh",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "以事件網格（Event Broker）驅動異質框架 Agent 協作的開發與執行平台，提供單機 Desktop 版、跨框架 Link SDK、評估器與監控。",
    limit: "架構偏事件驅動企業中台，導入學習曲線較高。",
    tags: ["Event Mesh", "Desktop", "Link SDK", "Observability"],
  },

  // === 終端機 CLI 階層編排 ===
  {
    name: "AWS CLI Agent Orchestrator (CAO)",
    url: "https://github.com/awslabs/cli-agent-orchestrator",
    category: "cli",
    metric: "~2.1k ★ · AWS Labs",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "AWS Labs 開源的終端機階層編排工具：由 Supervisor 主管 Agent 在隔離 tmux 中向 14+ 種廠商 CLI（Claude Code、Codex、Kiro、Antigravity、Copilot、Cursor、Hermes 等）平行或循序派工。",
    limit: "純終端機與開發者工作流，沒有面向非技術人員的圖形化管理介面。",
    tags: ["Supervisor → Worker", "tmux", "14+ CLIs", "Apache 2.0"],
  },
  {
    name: "Gas Town / Gas City",
    url: "https://github.com/gastownhall/gastown",
    category: "cli",
    metric: "~19k ★ · 七角色階層",
    openSource: true,
    selfHost: true,
    hierarchy: true,
    desc: "終端機生態裡角色階層最細緻的編排系統（Mayor 總派工 / Crew / Polecats / Witness 監工 / Refinery 合併 / Deacon / Dogs），搭配 Git 持久化信箱與交接，混搭 Claude Code、Codex、Gemini、Copilot。",
    limit: "高度工程導向且角色複雜，適合進階開發者或大規模平行程式開發。",
    tags: ["7-Role Hierarchy", "Mailbox", "Git Worktree", "ACP / K8s"],
  },
  {
    name: "Vibe Kanban / Paradev / cmux / Paseo",
    url: "https://github.com/BloopAI/vibe-kanban",
    category: "cli",
    metric: "17k–29k ★ · 平行開發指揮",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "多 Coding Agent 視覺化看板與平行桌面指揮環境，讓開發者同時在獨立 Git worktree 或遠端沙盒中派單給 Claude Code、Codex、Cursor、OpenCode 並統一 Review Diff。",
    limit: "偏工程師「單人指揮多工單」，著重平行派單而非多層自主管理。",
    tags: ["Kanban", "Git Worktree", "Claude Code", "Codex", "Desktop"],
  },
  {
    name: "PAL MCP Server & MCP Agent Mail",
    url: "https://github.com/BeehiveInnovations/pal-mcp-server",
    category: "cli",
    metric: "~11.9k / ~2.3k ★ · MCP 橋接",
    openSource: true,
    selfHost: true,
    hierarchy: false,
    desc: "PAL MCP 讓 Claude Code / Codex / Gemini CLI 隨時找其他雲端模型或線下 Ollama 辯論與互審；MCP Agent Mail（含 Rust 新版）則替本機多 Agent 提供收件匣、對話串與檔案鎖。",
    limit: "屬於輕量通訊外掛，不含視覺化管理後台。",
    tags: ["Ollama 離線", "Multi-Model Review", "Inbox", "File Lease"],
  },
];

/* ==========================================================================
   Theme Toggle (follows Modern Web Guidance two-state override model)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (!toggleBtn || !meta) return;

  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const applyMeta = (stored) => {
    meta.content = stored === "light" || stored === "dark" ? stored : "light dark";
  };

  toggleBtn.addEventListener("click", () => {
    let stored = null;
    try {
      stored = localStorage.getItem("color-scheme");
    } catch {
      stored = null;
    }

    const system = getSystemTheme();
    const currentRendered = stored === "light" || stored === "dark" ? stored : system;
    const target = currentRendered === "dark" ? "light" : "dark";

    if (target === system) {
      try {
        localStorage.removeItem("color-scheme");
      } catch {
        // Ignore storage errors; still apply to current view
      }
      applyMeta(null);
    } else {
      try {
        localStorage.setItem("color-scheme", target);
      } catch {
        // Ignore storage errors; still apply to current view
      }
      applyMeta(target);
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyMeta(event.newValue);
    }
  });
}

/* ==========================================================================
   Scrollspy (native scroll-target-group + IntersectionObserver fallback)
   ========================================================================== */
function initScrollspy() {
  const navLinks = Array.from(document.querySelectorAll(".primary-nav a[href^='#']"));
  if (!navLinks.length) return;

  const supportsNative = CSS.supports("scroll-target-group: auto");

  if (supportsNative) {
    const syncAriaCurrent = () => {
      const current = document.querySelector(".primary-nav a:target-current");
      navLinks.forEach((link) => {
        if (link === current) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };
    syncAriaCurrent();
    document.addEventListener("scrollend", syncAriaCurrent);
  } else {
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("target-current", active);
            if (active) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   Interactive Directory (Category filter + Search + Capability toggles)
   ========================================================================== */
function initDirectory() {
  const categoryBar = document.getElementById("category-bar");
  const grid = document.getElementById("project-grid");
  const searchInput = document.getElementById("directory-search");
  const chkHierarchy = document.getElementById("filter-hierarchy");
  const chkSelfHost = document.getElementById("filter-selfhost");
  const chkOpenSource = document.getElementById("filter-opensource");
  const resultCount = document.getElementById("result-count");
  const resetBtn = document.getElementById("reset-filters");

  if (!categoryBar || !grid) return;

  const state = {
    category: "all",
    query: "",
    hierarchyOnly: false,
    selfHostOnly: false,
    openSourceOnly: false,
  };

  const categoryLabels = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  // Build category buttons
  CATEGORIES.forEach((cat) => {
    const count =
      cat.id === "all"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === cat.id).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn";
    btn.dataset.category = cat.id;
    btn.setAttribute("aria-pressed", cat.id === "all" ? "true" : "false");
    btn.innerHTML = `<span>${cat.label}</span><span class="cat-count">${count}</span>`;

    btn.addEventListener("click", () => {
      state.category = cat.id;
      categoryBar.querySelectorAll(".cat-btn").forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.category === cat.id ? "true" : "false");
      });
      render();
    });

    categoryBar.appendChild(btn);
  });

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function render() {
    const q = state.query.trim().toLowerCase();

    const filtered = PROJECTS.filter((p) => {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (state.hierarchyOnly && !p.hierarchy) return false;
      if (state.selfHostOnly && !p.selfHost) return false;
      if (state.openSourceOnly && !p.openSource) return false;
      if (q) {
        const haystack = [
          p.name,
          p.desc,
          p.limit,
          p.metric,
          categoryLabels[p.category] || "",
          ...p.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const hasActiveFilter =
      state.category !== "all" ||
      q.length > 0 ||
      state.hierarchyOnly ||
      state.selfHostOnly ||
      state.openSourceOnly;

    if (resetBtn) {
      resetBtn.hidden = !hasActiveFilter;
    }

    if (resultCount) {
      resultCount.textContent = `顯示 ${filtered.length} / ${PROJECTS.length} 項專案與平台`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <p>沒有符合目前篩選條件的專案。試著清除關鍵字或放寬條件。</p>
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const attrs = [];
      if (item.hierarchy) attrs.push("支援階層／派工");
      if (item.selfHost) attrs.push("可地端／自架");
      if (item.openSource) attrs.push("開源");

      card.innerHTML = `
        <div class="project-head">
          <h3 class="project-title">
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(item.name)}</span>
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
                <path d="M6 3h7v7M13 3L6.5 9.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </a>
          </h3>
          <span class="project-metric">${escapeHtml(item.metric)}</span>
        </div>
        <div class="project-submeta">
          <span class="cat-tag">${escapeHtml(categoryLabels[item.category] || "")}</span>
          ${attrs.map((a) => `<span class="attr-tag">${escapeHtml(a)}</span>`).join("")}
        </div>
        <p class="project-desc">${escapeHtml(item.desc)}</p>
        <p class="project-limit"><strong>現況限制：</strong>${escapeHtml(item.limit)}</p>
        <div class="project-tags" aria-label="支援對象與關鍵特性">
          ${item.tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
      `;
      fragment.appendChild(card);
    });

    grid.replaceChildren(fragment);
  }

  let debounceTimer;
  searchInput?.addEventListener("input", (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.query = e.target.value;
      render();
    }, 120);
  });

  chkHierarchy?.addEventListener("change", (e) => {
    state.hierarchyOnly = e.target.checked;
    render();
  });

  chkSelfHost?.addEventListener("change", (e) => {
    state.selfHostOnly = e.target.checked;
    render();
  });

  chkOpenSource?.addEventListener("change", (e) => {
    state.openSourceOnly = e.target.checked;
    render();
  });

  resetBtn?.addEventListener("click", () => {
    state.category = "all";
    state.query = "";
    state.hierarchyOnly = false;
    state.selfHostOnly = false;
    state.openSourceOnly = false;
    if (searchInput) searchInput.value = "";
    if (chkHierarchy) chkHierarchy.checked = false;
    if (chkSelfHost) chkSelfHost.checked = false;
    if (chkOpenSource) chkOpenSource.checked = false;
    categoryBar.querySelectorAll(".cat-btn").forEach((b) => {
      b.setAttribute("aria-pressed", b.dataset.category === "all" ? "true" : "false");
    });
    render();
  });

  render();
}

/* ==========================================================================
   HTML Escaping Utility
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ==========================================================================
   Rolling 30-Day News Section (loads ./news.json)
   ========================================================================== */
const NEWS_CATEGORIES = [
  { id: "all", label: "全部動態" },
  { id: "cloud-agent", label: "雲端個人代理" },
  { id: "open-cli", label: "開源代理與 CLI" },
  { id: "protocol", label: "協定與標準" },
  { id: "enterprise", label: "企業與安全治理" },
];

async function initNewsSection() {
  const listEl = document.getElementById("news-list");
  const catBarEl = document.getElementById("news-category-bar");
  const countEl = document.getElementById("news-count");
  const windowEl = document.getElementById("news-window");
  const updatedEl = document.getElementById("news-updated");
  const scheduleEl = document.getElementById("news-schedule");
  const heroUpdatedEl = document.getElementById("hero-updated");
  const statNewsCountEl = document.getElementById("stat-news-count");
  const expandWrap = document.getElementById("news-expand-wrap");
  const expandBtn = document.getElementById("news-expand-btn");

  if (!listEl || !catBarEl) return;

  let data;
  try {
    const res = await fetch("./news.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = await res.json();
  } catch {
    listEl.innerHTML = `
      <div class="empty-state">
        <p>目前無法載入最新新聞資料，請重新整理頁面或前往 GitHub 檢視 <code>news.json</code>。</p>
      </div>
    `;
    if (countEl) countEl.textContent = "載入失敗";
    return;
  }

  const windowDays = Number(data.window_days) || 30;
  const allItems = Array.isArray(data.items) ? [...data.items] : [];
  allItems.sort((a, b) => String(b.date).localeCompare(String(a.date)));

  // Format updated_at cleanly in Asia/Taipei
  if (data.updated_at) {
    const dt = new Date(data.updated_at);
    if (!Number.isNaN(dt.getTime())) {
      const formatted = new Intl.DateTimeFormat("zh-TW", {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(dt);
      if (updatedEl) updatedEl.textContent = `${formatted} (UTC+8)`;
      if (heroUpdatedEl) heroUpdatedEl.textContent = `最後更新：${formatted} (台灣時間)`;
    }
  }

  if (windowEl && data.window_start && data.window_end) {
    windowEl.textContent = `${data.window_start} ～ ${data.window_end}（過去 ${windowDays} 天）`;
  }
  if (scheduleEl && data.schedule_label) {
    scheduleEl.textContent = data.schedule_label;
  }
  if (statNewsCountEl) {
    statNewsCountEl.textContent = `${allItems.length} 則`;
  }

  const catLabels = Object.fromEntries(NEWS_CATEGORIES.map((c) => [c.id, c.label]));
  const state = {
    category: "all",
    expanded: false,
  };
  const INITIAL_LIMIT = 6;

  NEWS_CATEGORIES.forEach((cat) => {
    const count =
      cat.id === "all"
        ? allItems.length
        : allItems.filter((item) => item.category === cat.id).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn";
    btn.dataset.newsCat = cat.id;
    btn.setAttribute("aria-pressed", cat.id === "all" ? "true" : "false");
    btn.innerHTML = `<span>${escapeHtml(cat.label)}</span><span class="cat-count">${count}</span>`;

    btn.addEventListener("click", () => {
      state.category = cat.id;
      state.expanded = cat.id !== "all";
      catBarEl.querySelectorAll(".cat-btn").forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.newsCat === cat.id ? "true" : "false");
      });
      renderNews();
    });

    catBarEl.appendChild(btn);
  });

  expandBtn?.addEventListener("click", () => {
    state.expanded = !state.expanded;
    renderNews();
  });

  function renderNews() {
    const filtered =
      state.category === "all"
        ? allItems
        : allItems.filter((item) => item.category === state.category);

    const visibleItems =
      state.category === "all" && !state.expanded
        ? filtered.slice(0, INITIAL_LIMIT)
        : filtered;

    if (countEl) {
      countEl.textContent =
        visibleItems.length < filtered.length
          ? `顯示最新 ${visibleItems.length} 則（共 ${filtered.length} 則）`
          : `共 ${filtered.length} 則近 ${windowDays} 天新聞`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p>近 ${windowDays} 天內尚無此分類新聞。</p>
        </div>
      `;
      if (expandWrap) expandWrap.hidden = true;
      return;
    }

    const frag = document.createDocumentFragment();
    visibleItems.forEach((item) => {
      const card = document.createElement("article");
      card.className = "news-card";
      const catLabel = catLabels[item.category] || item.category;
      const tags = Array.isArray(item.tags) ? item.tags : [];

      card.innerHTML = `
        <div class="news-card-meta">
          <div class="news-card-left">
            <time class="news-date" datetime="${escapeHtml(item.date)}">${escapeHtml(item.date)}</time>
            <span class="cat-tag">${escapeHtml(catLabel)}</span>
          </div>
          <span class="news-source">${escapeHtml(item.source)}</span>
        </div>
        <h3 class="news-title">
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(item.title)}</span>
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M6 3h7v7M13 3L6.5 9.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </h3>
        <p class="news-summary">${escapeHtml(item.summary)}</p>
        <div class="project-tags" aria-label="相關主題標籤">
          ${tags.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
      `;
      frag.appendChild(card);
    });

    listEl.replaceChildren(frag);

    if (expandWrap && expandBtn) {
      if (state.category === "all" && filtered.length > INITIAL_LIMIT) {
        expandWrap.hidden = false;
        expandBtn.textContent = state.expanded
          ? "收合為最新 6 則"
          : `展開全部 ${filtered.length} 則近 ${windowDays} 天新聞`;
      } else {
        expandWrap.hidden = true;
      }
    }
  }

  renderNews();
}

/* ==========================================================================
   Share Link Copy Helper
   ========================================================================== */
function initShareButtons() {
  const buttons = document.querySelectorAll("[data-copy-share]");
  const toast = document.getElementById("toast");
  if (!buttons.length || !toast) return;

  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2400);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      try {
        if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
          await navigator.share({
            title: document.title,
            url: shareUrl,
          });
          return;
        }
        await navigator.clipboard.writeText(shareUrl);
        showToast("已複製本頁分享連結");
      } catch {
        showToast("無法自動複製，請直接複製瀏覽器網址");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initScrollspy();
  initNewsSection();
  initDirectory();
  initShareButtons();
});
