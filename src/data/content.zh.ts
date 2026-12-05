import type { SiteContent } from '../types/content';

export const contentZh: SiteContent = {
  meta: {
    title: 'AgentHub — 官方 AI 编程智能体的统一远程续聊与跨端控制面',
    description:
      '开源自部署的官方 AI 编程智能体远程控制面，原生对接 Claude Code、OpenAI Codex、Antigravity 与 ACP v1 插件。纯 Rust 单二进制 Runner、Tailnet/LAN 多通道回退、手机端多机用量与 MCP 洞察、Web PWA 与原生 Android。',
  },
  nav: {
    skipToContent: '跳至正文内容',
    primaryLabel: '主导航',
    mobileLabel: '移动端菜单',
    footerLabel: '页脚链接',
    howItWorks: '连接架构',
    features: '核心能力',
    showcase: '多端实拍',
    security: '安全隐私',
    faq: '常见问题',
    github: 'GitHub',
    getStarted: '立即开始',
    toggleMenu: '切换导航菜单',
    switchToDark: '切换至森墨深色主题',
    switchToLight: '切换至青岚浅色主题',
    languageLabel: '切换语言',
  },
  hero: {
    eyebrow: 'MIT 开源 · Rust 单二进制 · 零入站端口 · Tailnet 容灾',
    headlinePrefix: '离开工位，依然',
    headlineAccent: '从容掌控',
    headlineSuffix: '本机的每一位 AI 编程智能体。',
    lead: 'AgentHub 不重复造推理循环，而是通过官方原生协议直接托管开发机上的 Claude Code、OpenAI Codex（支持共享 app-server 模式）、Antigravity 2.0、Claude Desktop 与 ACP v1 插件。仅占约 13.5 MB 内存的 Rust 守护进程经 Tailnet、局域网或公网 HTTPS Relay 主动出站，让你在任意浏览器或 Android 手机上零侵入预览桌面实时会话、审查脱敏 Diff、远程浏览目录、查看多机 Token 用量与 MCP 清单，或一键急停。',
    prereqPrefix: '已经在用本地 AI 编程工具？先读 ',
    prereqLink: '系统架构文档',
    prereqSuffix: '，或直接启动带令牌保护的 :4200 本机控制台零服务器体验。',
    primaryCta: '下载与自部署',
    secondaryCta: '访问 GitHub',
    supportedLabel: '原生支持 5 大官方运行时与 SHA-256 校验 ACP v1 插件',
    acpNote: '+ SHA-256 校验 ACP v1 插件',
    stage: {
      hostLabel: 'workstation-01 · Codex app-server',
      statusLive: '等待你的审批',
      statusApproved: '已批准 · 单测全部通过',
      statusDenied: '已拒绝 · 等待补充指令',
      statusStopped: '已安全中断当前轮次',
      workspaceBadge: 'ws-agenthub-demo',
      userPrompt: '给 Remote Relay v3 加上断线重连幂等水位校验，输出代码 Diff 并跑通单测。',
      thinkingSummary: '会话活动 · 0.6s · 已定位 relay.rs 中的 client_seq 水位边界',
      assistantReply: '已更新 OutboxFrame 入队逻辑，按 ack_watermark 跳过重复帧并以幂等方式提交。',
      diffFile: 'relay.rs',
      diffStatusPending: '待审批',
      diffStatusDone: '已通过 · 4/4 单测',
      approvalApp: 'AgentHub · 移动端实时审批',
      approvalTitle: 'Codex 请求执行单元测试命令',
      approvalCommand: 'cargo test --test relay_idempotency',
      approvalMeta: 'Tailnet WSS · ws-agenthub-demo · host_generation #14',
      btnApprove: '批准执行',
      btnDeny: '拒绝',
      btnStop: '急停',
      btnReset: '重播演示',
      approvedReceipt: '已回执 client_cmd_id=9f4a · 4 通过 / 0 失败（0.42s）· 多端状态保持同步。',
      deniedReceipt: '已安全拒绝该命令。智能体已暂停，可直接在手机端补充新指令。',
      stoppedReceipt: '中断信号已通过出站 WSS 送达，本机原生进程已优雅中止且保留完整转录。',
      tryHint: '可交互实景演示 — 点击 "批准执行 / 拒绝 / 急停" 试试看',
    },
  },
  metrics: [
    {
      value: '~13.5 MB',
      label: 'Rust Runner 常驻内存',
      detail: 'poll/WSAPoll 事件驱动 :4200 控制台、原生 Win32 托盘、64 MiB 封顶事件库与 6.9 倍提速 Codex 冷扫。',
    },
    {
      value: '~8.4 MiB',
      label: '静态 Web 前门开销',
      detail: 'Vite 8 静态产物 + Nginx 同源反代，零解析 SSE 广播与 SWR 远端用量缓存。',
    },
    {
      value: '0 端口',
      label: '开发机公网暴露',
      detail: '仅主动出站 TLS/WSS，支持 Tailnet / 局域网自动优选回退与 Tailscale Serve 零公网直连。',
    },
    {
      value: '5 + ACP v1',
      label: '官方运行时矩阵',
      detail: '原生对接 Antigravity 2.0、Codex（含共享模式）、Claude Code、Claude Desktop、DeepSeek 与校验插件。',
    },
  ],
  topology: {
    index: '01',
    eyebrow: '连接架构',
    title: 'Tailnet / 局域网优先，公网 Relay 自动兜底，全程直连自有网关',
    lead: '没有第三方云账号，不在开发机上开放任何公网端口，并在低延迟私网与公网中继之间自动切换恢复。',
    nodes: {
      workstation: {
        badge: '本机唯一控制面',
        title: 'agenthub-runner',
        subtitle: '驻留开发机的纯 Rust 单二进制守护进程',
        bullets: [
          '原生托管官方 CLI 协议，并支持 --codex-shared 本机回环共享中枢',
          '内置 local-web.token 保护的 :4200 控制台、Win32 托盘与 64 MiB 封顶事件库',
          '通过 fs_guard 守卫远程目录边界，API Key 与 MCP 密钥出站前强制脱敏',
        ],
      },
      gateway: {
        badge: '自部署中枢',
        title: 'Gateway (@agent-pulse/api)',
        subtitle: 'Docker Compose（纯 SQLite）、Systemd 或 Tailscale Serve',
        bullets: [
          'Ed25519 设备验签、团队角色权限护栏与 HttpOnly Cookie 会话',
          '2 万条 / 256 MiB 有界事件回放、零解析 SSE 与实时 presence 在线态推送',
          'SQLite SWR 远端洞察缓存与多机用量聚合',
        ],
      },
      clients: {
        badge: '跨端控制表面',
        title: 'Web PWA 与原生 Android',
        subtitle: '任意桌面浏览器、手机 PWA 或 Kotlin Compose 原生客户端',
        bullets: [
          '跨多台电脑聚合 "正在工作" 总览，支持待审批卡片行内批准/拒绝',
          '全引擎零侵入实时预览、远程目录浏览与多机用量/MCP/插件控制台',
          'Tailnet/Relay 双路容灾、亚克力玻璃风格与锁屏脱敏通知',
        ],
      },
    },
    linkOutboundTop: 'Tailnet / LAN 优先 · WSS 回退',
    linkOutboundBottom: '0 入站端口 · ws-* 脱敏',
    linkClientsTop: 'HTTPS / WSS / SSE',
    linkClientsBottom: 'Remote v3 · 在线态 & SWR',
    pillars: [
      {
        title: '官方原生协议保真与 Codex 共享模式',
        body: '直连 Codex app-server（支持 --codex-shared 回环共享，桌面 CLI 与手机共用同一活会话）、Claude Code 真实 ID 原子迁移与移动端工具审批、Antigravity 2.0 逐步流式输出及 ACP protocolVersion 1。',
      },
      {
        title: '全引擎零侵入预览与单写者代际隔离',
        body: '打开任意桌面会话（包括正在生成中的 Antigravity 或 Claude 会话）默认只读预览、绝不抢焦点；发消息时再接管写权，空闲后自动归还。',
        helpTip: {
          ariaLabel: '查看零侵入预览与代际隔离机制说明',
          title: '预览、接管与空闲回收',
          points: [
            {
              lead: '默认零侵入预览：',
              detail: '所有支持通用预览的引擎打开历史会话默认进入',
              code: 'ConnectMode.PREVIEW',
            },
            {
              lead: '代际防脑裂：',
              detail: '每次写入接管单调递增',
              code: 'host_generation',
            },
            {
              lead: '空闲自动回收：',
              detail: '借用 Codex 写权空闲 5 分钟归还；独占空闲进程默认回收阈值',
              code: '600s',
            },
          ],
        },
      },
      {
        title: 'Tailnet / 局域网多通道自动容灾',
        body: 'Runner 与 Android 优先探测 Tailnet 或局域网直连，离开内网时毫秒级切换至公网 HTTPS Relay，恢复可达后自动切回低延迟主通道。',
        helpTip: {
          ariaLabel: '查看 Tailnet 与局域网多通道选路说明',
          title: '多端点选路与零公网部署',
          points: [
            {
              lead: 'Runner 优先选路：',
              detail: '私网端点 4 秒快速探活，不通即切公网，参数',
              code: '--preferred-server',
            },
            {
              lead: '网关零公网端口：',
              detail: '同 Tailnet 宿主机可直接暴露私有端口',
              code: 'tailscale serve --https=3443',
            },
            {
              lead: 'Android 自动切备：',
              detail: '传输异常自动切换备用地址并定时回探主路径',
              code: 'fallbackGatewayBase',
            },
          ],
        },
      },
      {
        title: '水位幂等续传与出站毒丸隔离',
        body: '切网或网关重启不丢已确认轮次、不重复触发带副作用命令；异常超大事件会被自动隔离降级，避免单条脏数据卡死整台工作站。',
        helpTip: {
          ariaLabel: '查看水位线续传与出站毒丸隔离说明',
          title: '幂等账本与出站自愈',
          points: [
            {
              lead: '持久化命令去重：',
              detail: '每条写入指令绑定唯一幂等键',
              code: 'client_cmd_id',
            },
            {
              lead: '零缺口补传：',
              detail: '重连仅增量拉取高于水位线的帧',
              code: 'ack_watermark',
            },
            {
              lead: '毒丸自动隔离：',
              detail: '连续 1008 策略拒收自动剥离超限 raw 载荷，严格保持序号连续',
              code: 'seq',
            },
          ],
        },
      },
    ],
  },
  features: {
    index: '02',
    eyebrow: '核心能力',
    title: '工位级智能体控制、跨机洞察与原生移动体验',
    lead: '面向真实的多机多仓库开发——在统一活跃总览里批量批复审批、在手机上复盘多台电脑的 Token 花费与 MCP 配置，或远程浏览并授权新目录。',
    primaryCard: {
      badge: '跨端远程续聊与控制',
      title: '覆盖每一台在线电脑的完整任务生命周期',
      subtitle: '不打扰桌面正在跑的任务，只在需要你拍板的瞬间一步介入。',
      items: [
        {
          title: '零侵入预览与发消息自动接管',
          body: '桌面正在跑的 Antigravity、Claude 或 Codex 会话默认只读实时预览不抢焦点；需要干预时直接发消息接管，空闲自动归还。',
        },
        {
          title: '60 FPS 分块流式与折叠活动卡',
          body: '长回复按 16 行确定性分块平铺渲染，思考过程默认折叠、连续工具调用合并为活动卡，回翻历史时锁定阅读位置不跳回底部。',
        },
        {
          title: '脱敏 Diff、双层输入框与气泡状态',
          body: '行内审查 <=64 KiB 红绿 Diff、处理 Claude/Codex 工具审批与多选问答；模型与思考强度收进双层输入栏，消息气泡下直显发送中/排队/重试状态，底部常驻急停按钮。',
        },
        {
          title: '统一 "正在工作" 总览与图标会话流',
          body: '按电脑聚合 "等待你处理（行内批准/拒绝）"、"正在运行" 与 "已接管待命"，配合带官方品牌图标的纯时间会话流与实时 SSE 在线态。',
        },
        {
          title: '远程目录浏览与工作区授权',
          body: '直接在 Web 或 Android 上浏览电脑盘符与目录、新建文件夹并授权新的 ws-* 工作区，由 Rust fs_guard 全路径拦截敏感与系统目录。',
        },
        {
          title: '跨应用横幅与锁屏脱敏提醒',
          body: '高优先级回复与审批横幅通知，锁屏界面自动隐藏敏感正文并要求解锁进入，支持进程重启深链直达原会话及可选 ntfy 推送。',
        },
      ],
    },
    sideCards: [
      {
        badge: '跨端与本机洞察',
        title: '多机用量统计、热力图与 MCP / 技能 / 钩子',
        body: '无需守在电脑前——Android、Web 与 :4200 全端统一查看多机汇总与单机花费、净消耗 Token、子代理折叠、真实缓存命中率、对齐 Magpie 费率表、高对比度翠绿热力图（16 天 / 16 周 / 20 周 / 53 周），后台 SWR 预加载秒开并带离线缓存与脱敏 MCP/技能/钩子清单。',
      },
      {
        badge: '可扩展运行时',
        title: '5 大原生核心 + 远端管理 ACP v1 插件',
        body: '开箱内置 Antigravity 2.0、OpenAI Codex（含 --codex-shared）、Claude Code、Claude Desktop、DeepSeek Harness；支持在手机或网页直接安装、启停与卸载经 SHA-256 校验的 ACP protocolVersion 1 插件（Gemini CLI、Grok Build、ZCode 等）。',
      },
      {
        badge: '原生质感与个性化',
        title: '亚克力玻璃、动态壁纸与明暗双主题',
        pill: '正在工作',
        body: 'Web 与 Android 共享青岚浅色与森墨深色令牌；Android 新增全应用亚克力玻璃透明风格（API 31+ 背景模糊）、自定义 GIF/动图 WebP/循环静音视频与 "流光极光 / 微光星尘" 动态聊天壁纸，以及本机自定义头像。',
      },
    ],
    milestones: {
      eyebrow: '近期演进 · v2.8.11 → v2.8.39',
      title: '连续 29 个版本沉淀的关键升级',
      subtitle: '以下能力均已落地在 Rust Runner、Gateway API、Web PWA 与原生 Android 代码主干中。',
      changelogLink: '查看完整更新日志',
      items: [
        {
          version: 'v2.8.39',
          date: '2026-12-05',
          title: '"正在工作" 活跃总览、亚克力玻璃与动态壁纸',
          summary:
            '新增跨机 "正在工作" 聚合页与行内审批、全应用亚克力玻璃透明风格、GIF/WebP/静音视频与内置动态聊天壁纸、自定义本地头像，以及高优先级跨应用横幅回复通知。',
          tags: ['Android', 'Runner'],
        },
        {
          version: 'v2.8.36–38',
          date: '2026-12-04',
          title: '全链路热路径提速、SWR 用量预加载与双层输入框',
          summary:
            'Codex 冷扫提速 6.9 倍、:4200 切换 poll/WSAPoll 事件驱动、本地事件库 64 MiB 自动瘦身、Android 16 行分块流式渲染、用量后台预加载、对话框内置模型切换与行内气泡状态。',
          tags: ['性能工程', '全栈'],
        },
        {
          version: 'v2.8.22–27',
          date: '2026-12-01',
          title: '手机/Web 远端用量与 MCP 洞察、通用预览与图标会话流',
          summary:
            '多机用量统计、Magpie 费率对齐、脱敏 MCP/技能/钩子与远端 ACP 插件管理全量登陆手机与网页；统一全引擎零侵入预览、实时 presence SSE 与按品牌图标平铺的纯时间列表。',
          tags: ['远端洞察', 'Web / 移动端'],
        },
        {
          version: 'v2.8.11–21',
          date: '2026-11-28',
          title: 'Tailnet 多通道容灾、Codex 共享模式、远程目录与 ACP v1',
          summary:
            '落地 Tailnet/LAN 自动优选与回退、--codex-shared 双向共享、fs_guard 远程目录浏览器、:4200 实例级令牌鉴权、出站毒丸隔离及 ACP protocolVersion 1 全端协议对齐。',
          tags: ['传输架构', '安全加固'],
        },
      ],
    },
  },
  showcase: {
    index: '03',
    eyebrow: '真实界面',
    title: 'Web PWA、原生 Android 与本机 Runner 的无滤镜实拍',
    lead: '以下截图均采自脱敏演示环境中的真实运行界面（开启本机路径自动隐藏）。点击任意图片即可唤出高清灯箱逐像素查看。',
    inspectHint: '点击查看大图',
    closeLightbox: '关闭预览',
    prevImage: '上一张截图',
    nextImage: '下一张截图',
    themeCompareLabel: '实机双主题切换对比：',
    themeMint: '青岚浅色',
    themeForest: '森墨深色',
    tabs: {
      web: {
        label: 'Web 远程端',
        summary: '桌面控制舱 + 移动端响应式 PWA，由约 8.4 MiB 静态 Nginx 同源承载，内置平铺图标会话流与远端用量/MCP 洞察面板。',
      },
      android: {
        label: 'Android 原生端',
        summary: 'Kotlin + Jetpack Compose 打造的 Remote v3 原生客户端，集成 "正在工作" 总览、明暗与亚克力玻璃风格、动态壁纸与单手拇指区交互。',
      },
      runner: {
        label: '本机 Runner (:4200)',
        summary: 'poll/WSAPoll 事件驱动且受 local-web.token 保护的纯 Rust 控制台，集成运行时探测、ACP v1 插件治理与用量账本。',
      },
    },
    images: {
      webDesktop: {
        id: 'web-desktop',
        src: './media/web-desktop-dark.png',
        alt: 'AgentHub 桌面 Web 远程控制舱实拍，展示多机侧栏、Codex 对话与红绿 Rust Diff 卡片',
        caption: '桌面 Web 远程控制舱 — 多机会话管理、折叠思考与行内红绿 Diff 审查',
        tag: 'Web 桌面端 · 森墨深色',
        width: 2240,
        height: 1560,
        kind: 'desktop',
      },
      webMobileLight: {
        id: 'web-mobile-light',
        src: './media/web-mobile-light.png',
        alt: 'AgentHub 手机 Web PWA 青岚浅色主题实拍，展示 ACP SHA-256 核验与命令回执',
        caption: '手机 Web PWA（青岚浅色）— 安全核验与命令执行卡片',
        tag: 'Web 移动端 · 青岚浅色',
        width: 1080,
        height: 1480,
        kind: 'mobile',
      },
      webMobileDark: {
        id: 'web-mobile-dark',
        src: './media/web-mobile-dark.png',
        alt: 'AgentHub 手机 Web PWA 森墨深色主题同会话实拍',
        caption: '手机 Web PWA（森墨深色）— 夜间低眩光配对令牌',
        tag: 'Web 移动端 · 森墨深色',
        width: 1080,
        height: 1480,
        kind: 'mobile',
      },
      androidSessions: {
        id: 'android-sessions',
        src: './media/android-sessions.png',
        alt: 'AgentHub Android 原生客户端多电脑会话列表与底部新建任务栏实拍',
        caption: '跨主机多会话列表与底部单手新建胶囊',
        tag: '会话总览 · 森墨深色',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      androidLiveLight: {
        id: 'android-live-light',
        src: './media/android-antigravity-light.png',
        alt: 'AgentHub Android 青岚浅色主题实拍：Antigravity 实时流式输出、合并工具活动卡、本机路径已隐藏脱敏与思考强度切换',
        caption: 'Antigravity 实时流式与路径脱敏',
        tag: 'Antigravity · 青岚浅色',
        width: 756,
        height: 1560,
        kind: 'mobile-light',
      },
      androidChat: {
        id: 'android-chat',
        src: './media/android-chat.png',
        alt: 'AgentHub Android 实拍：已接管会话条、思考过程与 4 次工具核验结果',
        caption: '实时接管活跃会话，随时一键归还控制权',
        tag: '会话接管 · 森墨深色',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      androidTools: {
        id: 'android-tools',
        src: './media/android-tools.png',
        alt: 'AgentHub Android 底部抽屉展开的工具命令日志与测试输出实拍',
        caption: '可展开工具执行时间线与完整终端命令回执',
        tag: '工具日志 · 森墨深色',
        width: 1080,
        height: 2400,
        kind: 'mobile',
      },
      runnerAgents: {
        id: 'runner-agents',
        src: './media/runner-agents.png',
        alt: 'AgentHub 本机 Rust Runner :4200 控制台展示 5 大官方运行时探测矩阵与会话计数',
        caption: '本机 :4200 控制台 — 官方运行时探测矩阵与就绪状态',
        tag: '运行时矩阵',
        width: 1640,
        height: 1080,
        kind: 'runner',
      },
      runnerUsage: {
        id: 'runner-usage',
        src: './media/runner-usage.png',
        alt: 'AgentHub 本机 Runner 用量账本实拍，含请求数、Token、预估费用、缓存命中率与 53 周热力图',
        caption: 'SQLite 冷热分层用量账本 — 费用、缓存命中率与 53 周活跃热力图',
        tag: '用量账本',
        width: 2080,
        height: 1640,
        kind: 'runner',
      },
    },
  },
  security: {
    index: '04',
    eyebrow: '安全与隐私',
    title: '没有官方托管云，不上传敏感凭据，每条边界均可源码审计',
    lead: 'AI 编程智能体直连你的核心代码仓。AgentHub 坚持将开发机本机 Rust Runner 作为唯一安全边界，而非引入不可控的第三方云中转。',
    honestyNote:
      '坦诚说明：VAPID 浏览器推送、邮件提醒与自建 ntfy 推送等可选增强默认全部关闭，仅在你自行配置自有服务后才启用；软件不做任何静默遥测或数据回传。',
    items: [
      {
        title: '开发机零入站端口与 Tailscale Serve 私有直连',
        body: 'agenthub-runner 不监听任何公网端口，仅主动出站发起 TLS/WSS。配合 Tailscale Serve 时，连自建 Gateway 也可彻底隐藏在私网 Tailnet 中。',
      },
      {
        title: '模型密钥永不离机 + 远端洞察出站脱敏',
        body: 'Anthropic、OpenAI、Google 及本地代理密钥始终留在本地 CLI 中；手机与网页查询 MCP 能力清单时，Runner 在出口强制剥离 env/headers 密钥值（仅留键名）、URL 凭据与敏感命令行参数。',
      },
      {
        title: 'ws-* 路径脱敏、fs_guard 目录围栏与毒丸隔离',
        body: '所有绝对路径出站前映射为不透明 ws-* 编号，Diff 严控在 <=64 KiB。远程目录浏览经 fs_guard 拦截 .ssh、.gnupg、.aws、.kube、.agenthub、系统/UNC 根目录及越界软链，并自动隔离超限异常帧。',
      },
      {
        title: 'Ed25519 验签、:4200 实例令牌、角色护栏与锁屏脱敏',
        body: '主机以 Ed25519 签名接入，本机 :4200 控制台启用每实例 local-web.token（0600/SDDL）+ SameSite=Strict Cookie，团队角色策略阻断非属主接管无沙箱会话，Android 锁屏通知自动隐藏正文直至解锁。',
      },
      {
        title: 'SHA-256 强制校验的 ACP v1 插件权威',
        body: '位于 ~/.agenthub/plugins/ 的 ACP protocolVersion 1 扩展插件启动前强制核验 SHA-256 摘要，并在有界工作池内串行调度，杜绝未校验二进制侵入本地会话。',
      },
    ],
  },
  faq: {
    index: '05',
    eyebrow: '常见问题',
    title: '部署前你最关心的几个实际问题',
    lead: '关于自部署成本、Tailnet 容灾、手机端用量洞察、双端防冲突以及开源协议的直接回答。',
    items: [
      {
        q: '为什么不直接用手机 SSH / Termux 连电脑，而要用 AgentHub？',
        a: '在 6 英寸手机屏上盯 120 列终端输出、横滑看代码 Diff 或敲命令确认权限非常吃力。AgentHub 直接对接智能体的结构化原生协议，提供零侵入实时预览、合并活动卡、红绿 Diff、跨机 "正在工作" 审批队列、远程目录浏览与锁屏脱敏提醒。',
      },
      {
        q: '一定要自己搭一台公网 Gateway 服务器吗？',
        a: '只有离开内网且经公网访问时才需要公网入口，一条纯 SQLite Docker Compose 命令（内置 Node 22 SQLite，无需 Postgres）即可拉起。如果设备都在同一 Tailnet 内，直接用 Tailscale Serve 即可零公网端口直连；仅在本机用控制台和用量账本，运行 agenthub-runner web 即可零服务器启动。',
      },
      {
        q: '目前开箱支持哪些 AI 编程智能体？',
        a: '内置 5 大原生核心槽位：Google Antigravity 2.0（agy）、OpenAI Codex（支持 --codex-shared 共享模式）、Claude Code、Claude Desktop 与 DeepSeek Harness。其余工具（Gemini CLI、Grok Build、ZCode 及自定义适配器）通过经 SHA-256 校验的 ACP protocolVersion 1 插件动态扩展，并支持在手机或网页直接远程安装与启停。',
      },
      {
        q: '在手机或网页上也能看 Token 花费和 MCP / 技能配置吗？',
        a: '可以。Remote Insights 将多机汇总与单机用量（含净消耗、子代理折叠、真实缓存命中率、Magpie 费率表对齐与翠绿热力图）以及出站脱敏后的 MCP/技能/钩子清单完整带到 Android 和 Web，并通过网关 SQLite SWR 后台预加载，电脑离线时仍可查看最近缓存快照。',
      },
      {
        q: '手机上正在看会话，我回到电脑前继续敲会不会冲突？',
        a: '不会。所有支持通用预览的引擎打开桌面会话（包括正在生成中的 Antigravity 或 Claude 会话）默认以只读预览进入，绝不抢焦点；只有发消息时才会按 host_generation 代际隔离接管写权。借用的 Codex 写权空闲 5 分钟自动归还（独占空闲进程 600 秒回收），也可开启 --codex-shared 让本机 CLI 与手机共用同一 app-server。',
      },
      {
        q: '在家里 Wi-Fi、Tailnet 和 5G 移动网络之间切换会断链吗？',
        a: '不会卡死。Runner 与 Android 均支持多端点自动选路（preferred_gateways / fallbackGatewayBase）：优先 4 秒快速探活私网 Tailnet 或局域网直连，切出内网时自动回退至公网 HTTPS Relay，回到内网后再无感切回主通道，且按水位线补齐所有未读帧。',
      },
      {
        q: '开源协议是什么？致谢了哪些上游开源项目？',
        a: 'AgentHub 基于 MIT 协议完全开源，无任何商业订阅限制。本机 :4200 控制台布局、厂商图标集与用量账本清晰溯源并致谢 yetone/magpie（MIT），Android 移动端交互理念致谢 stablyai/orca（Apache 2.0 / MIT）。',
      },
    ],
  },
  install: {
    index: '06',
    eyebrow: '快速开始',
    title: '几秒体验本机控制台，或三步完成全栈自部署',
    lead: '前往 GitHub Releases 获取预编译安装包，或用一条纯 SQLite Docker Compose 命令在你的 VPS、家庭服务器或私有 Tailnet 上拉起远程网关。',
    latestReleaseLabel: 'GitHub 最新发布',
    releaseNotesLink: '查看发布说明',
    downloadAndroid: '下载 Android APK',
    downloadRunner: '下载 Windows Runner',
    allAssetsLink: '在 GitHub 查看全部构建与 SHA-256 校验文件',
    checksumNote: '每个 GitHub 发版标签均提供 Windows x64 Runner 压缩包、签名 Android APK 及完整 SHA-256 校验清单。',
    specsTitle: '发版产物与运行基线',
    specs: [
      { label: 'Runner 二进制', value: 'Windows x64 / macOS / Linux（约 13.5 MB · 64 MiB 库封顶）' },
      { label: 'Gateway 网关', value: 'Docker Compose · Node >=22 SQLite · Tailnet/LAN 容灾' },
      { label: '原生客户端', value: 'Android 8.0+ · Kotlin Compose · 亚克力与动态壁纸' },
      { label: '安全校验', value: 'MIT · 零遥测 · 本机令牌鉴权 · 全量 SHA-256 清单' },
    ],
    copyLabel: '复制',
    copiedLabel: '已复制',
    tabs: {
      docker: {
        label: 'Docker 自部署',
        badge: '推荐 · 纯 SQLite 零外部库',
        description: '内置 Node 22 SQLite，零外部数据库依赖，一次性拉起 Gateway API 与约 8.4 MiB 静态 Web PWA（支持公网反代或 Tailscale Serve）。',
        steps: [
          {
            step: '1',
            title: '拉取仓库并配置网关密钥',
            note: '复制极简自部署环境模板，并填入 32 字节以上的随机登录限流密钥。',
            helpTip: {
              ariaLabel: '查看网关环境变量配置提示',
              title: '环境密钥配置清单',
              points: [
                {
                  lead: '必填变量：',
                  detail: '生成 >=32 字节随机 base64url 串写入',
                  code: 'AGENT_PULSE_LOGIN_RATE_LIMIT_SECRET',
                },
                {
                  lead: '快捷生成：',
                  detail: '终端执行',
                  code: 'openssl rand -base64 32',
                },
                {
                  lead: '权限收紧：',
                  detail: '保持环境文件仅属主可读：',
                  code: 'chmod 600 deploy/docker.env',
                },
              ],
            },
            command:
              'git clone https://github.com/xiaoran7/agenthub.git && cd agenthub\ncp deploy/docker.env.selfhost.example deploy/docker.env\nchmod 600 deploy/docker.env',
          },
          {
            step: '2',
            title: '一键启动网关与静态 Web 前门',
            note: '默认在 3000 端口提供同源 Web + API 入口，外层挂上 HTTPS 反向代理或 Tailscale Serve 即可。',
            command:
              'docker compose --env-file deploy/docker.env \\\n  -f deploy/docker-compose.selfhost.yml up -d --build',
          },
          {
            step: '3',
            title: '配对开发机 Runner 与手机端',
            note: '在开发机运行 agenthub-runner daemon 连接自有网关（可选开启 Tailnet 优先或共享 Codex 模式），随后打开 Web PWA 或 Android APK。',
            helpTip: {
              ariaLabel: '查看 Runner 多通道与共享 Codex 可选参数',
              title: '常用进阶启动参数',
              points: [
                {
                  lead: 'Tailnet / 局域网优先：',
                  detail: '优先直连私网网关，不通自动回退公网 Relay：',
                  code: '--preferred-server https://node.ts.net:3443',
                },
                {
                  lead: 'Codex 共享中枢：',
                  detail: '让桌面 Codex CLI 与 AgentHub 共用同一活 app-server：',
                  code: '--codex-shared',
                },
                {
                  lead: '空闲进程回收：',
                  detail: '调节可恢复独占子进程空闲回收秒数（默认 600）：',
                  code: 'AGENTHUB_MANAGED_PROCESS_IDLE_SECONDS',
                },
              ],
            },
            command: 'agenthub-runner daemon',
          },
        ],
      },
      local: {
        label: '仅本机控制台',
        badge: '无需服务器',
        description: '单文件 Rust Runner 直接驻留开发机，立即获得运行时探测、ACP v1 插件管理与 SQLite 用量账本。',
        steps: [
          {
            step: '1',
            title: '获取 agenthub-runner 单二进制',
            note: '从 GitHub Releases 解压 Windows x64 压缩包，或在 macOS / Linux 上通过 Cargo 编译。',
            command: 'agenthub-runner --version',
          },
          {
            step: '2',
            title: '启动带令牌保护的 :4200 控制台',
            note: '事件驱动本机控制台由每实例 local-web.token 保护（经系统托盘打开自动免感解锁），自动探测运行时与历史用量。',
            command: 'agenthub-runner web',
          },
          {
            step: '3',
            title: '可选：后台守护与系统托盘常驻',
            note: '稳态仅占约 13.5 MB 内存且无黑框闪烁，随时按需唤起独立 WebView2 界面。',
            command: 'agenthub-runner daemon',
          },
        ],
      },
      source: {
        label: '源码构建开发',
        badge: 'Node >=22 · Rust 2024',
        description: '完整 Monorepo 本地调试，含 Rust 全工作区单测与 Vite 热更新。',
        steps: [
          {
            step: '1',
            title: '安装工作区依赖',
            note: '需要 Node.js >= 22 与 Rust 2024 工具链。',
            command: 'git clone https://github.com/xiaoran7/agenthub.git && cd agenthub\nnpm ci',
          },
          {
            step: '2',
            title: '并行启动 Gateway、Web 端与 Runner',
            note: '三层通过公开文档化的 Remote v3 与 IPC v2 协议通信。',
            command:
              'npm start --workspace @agent-pulse/api\nnpm run dev --workspace @agent-pulse/web\ncargo run -p agenthub-runner -- daemon',
          },
          {
            step: '3',
            title: '执行全仓自动化门禁',
            note: '校验 Rust clippy 零警告、TypeScript 类型、行数规范与协议测试。',
            command: 'cargo test --workspace && npm run typecheck && npm test',
          },
        ],
      },
    },
  },
  footer: {
    tagline: '官方 AI 编程智能体会话的开源远程续聊与跨端控制面。',
    attributionPrefix: '由 Tanner 构建 · MIT 开源协议 · 上游开源致谢：',
    copyright: 'AgentHub Project',
    links: [
      { label: 'GitHub', href: 'https://github.com/xiaoran7/agenthub' },
      { label: 'Releases', href: 'https://github.com/xiaoran7/agenthub/releases' },
      { label: '更新日志', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/CHANGELOG.md' },
      { label: '系统架构', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/ARCHITECTURE.md' },
      { label: '同步协议', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/SYNC_PROTOCOL.md' },
      { label: '部署指南', href: 'https://github.com/xiaoran7/agenthub/blob/main/docs/DEPLOYMENT.md' },
      { label: 'MIT 许可证', href: 'https://github.com/xiaoran7/agenthub/blob/main/LICENSE' },
    ],
  },
};
