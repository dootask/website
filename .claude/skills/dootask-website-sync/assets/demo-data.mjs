// Curated Dribbble-grade CN & EN showcase datasets for DooTask v1.11.0 screenshots

function svgDataUri(svg) {
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`
}

// Bespoke warm editorial illustrated avatars (crisp at any DPI, harmonious palette)
function makeAvatar(bg1, bg2, hair, skin, shirt, accent, style = 0) {
    const hairPaths = [
        // 0: neat side-part
        `<path d="M28 52c0-17 12-28 28-28s28 11 28 28c-4-9-13-13-25-13-14 0-24 5-31 13z" fill="${hair}"/>`,
        // 1: bob cut
        `<path d="M24 62c0-24 12-38 32-38s32 14 32 38c0 9-3 16-7 20H31c-4-4-7-11-7-20z" fill="${hair}"/>`,
        // 2: short modern crop
        `<path d="M30 48c1-15 11-24 26-24 14 0 24 8 26 22-6-6-15-9-26-9-11 0-19 4-26 11z" fill="${hair}"/>`,
        // 3: wavy shoulder hair
        `<path d="M22 66c0-26 13-42 34-42s34 16 34 42c0 11-5 19-11 23H33c-6-4-11-12-11-23z" fill="${hair}"/>`,
        // 4: sleek parted hair with glasses
        `<path d="M29 50c1-16 11-26 27-26s26 10 27 26c-7-8-16-11-27-11s-20 3-27 11z" fill="${hair}"/>`,
        // 5: high bun
        `<circle cx="56" cy="20" r="11" fill="${hair}"/><path d="M26 58c0-20 12-33 30-33s30 13 30 33c-5-8-14-12-30-12s-25 4-30 12z" fill="${hair}"/>`,
    ]
    const glasses = style === 4
        ? `<g stroke="#1e293b" stroke-width="2.2" fill="none"><rect x="39" y="51" width="13" height="9" rx="4"/><rect x="60" y="51" width="13" height="9" rx="4"/><line x1="52" y1="55" x2="60" y2="55"/></g>`
        : ''
    return svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112" width="112" height="112">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
  </defs>
  <rect width="112" height="112" fill="url(#g)"/>
  <circle cx="92" cy="20" r="24" fill="${accent}" opacity="0.22"/>
  <path d="M18 112c4-22 18-32 38-32s34 10 38 32z" fill="${shirt}"/>
  <rect x="49" y="69" width="14" height="15" rx="7" fill="${skin}"/>
  ${style === 1 || style === 3 ? hairPaths[style] : ''}
  <circle cx="56" cy="54" r="21" fill="${skin}"/>
  ${style !== 1 && style !== 3 ? hairPaths[style] : ''}
  <circle cx="48" cy="55" r="2.2" fill="#1e293b"/>
  <circle cx="64" cy="55" r="2.2" fill="#1e293b"/>
  <path d="M50 64c3.5 3 8.5 3 12 0" stroke="#9a5b4a" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  ${glasses}
</svg>`)
}

function makeBotAvatar(c1, c2) {
    return svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 112 112" width="112" height="112">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="112" height="112" fill="url(#bg)"/>
  <path d="M56 26l6.5 19.5L82 52l-19.5 6.5L56 78l-6.5-19.5L30 52l19.5-6.5z" fill="#ffffff"/>
  <circle cx="80" cy="30" r="5" fill="#ffffff" opacity="0.75"/>
  <circle cx="32" cy="80" r="3.5" fill="#ffffff" opacity="0.6"/>
</svg>`)
}

export const AVATARS = {
    101: makeAvatar('#dbeafe', '#bfdbfe', '#1e293b', '#f8d3b8', '#2563eb', '#60a5fa', 0),
    102: makeAvatar('#fce7f3', '#fbcfe8', '#451a03', '#f9d8c0', '#db2777', '#f472b6', 1),
    103: makeAvatar('#dcfce7', '#bbf7d0', '#0f172a', '#f2c7a5', '#059669', '#34d399', 4),
    104: makeAvatar('#ede9fe', '#ddd6fe', '#312e81', '#fae0cb', '#7c3aed', '#a78bfa', 3),
    105: makeAvatar('#ffedd5', '#fed7aa', '#292524', '#efc19c', '#ea580c', '#fb923c', 2),
    106: makeAvatar('#ccfbf1', '#99f6e4', '#134e4a', '#f7d4bc', '#0d9488', '#2dd4bf', 5),
    901: '/images/avatar/default_dooai.png',
    902: makeBotAvatar('#6366f1', '#8b5cf6'),
    903: makeBotAvatar('#10b981', '#06b6d4'),
}

function fmtDate(offsetDays = 0, time = '18:00:00') {
    const d = new Date()
    d.setDate(d.getDate() + offsetDays)
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd} ${time}`
}

export function buildDemoData(locale = 'zh') {
    const zh = locale === 'zh'
    const T = (c, e) => (zh ? c : e)

    const users = [
        {
            userid: 101,
            email: 'alex@dootask.com',
            nickname: T('林舟', 'Alex Lin'),
            nickname_original: T('林舟', 'Alex Lin'),
            profession: T('产品负责人', 'Product Lead'),
            department: [1],
            department_name: T('产品研发中心', 'Product & Engineering'),
            userimg: AVATARS[101],
            bot: 0,
            az: T('L', 'A'),
            pinyin: T('linzhou', 'AlexLin'),
            line_at: fmtDate(0, '10:30:00'),
            disable_at: null,
            online: true,
            identity: ['admin'],
            changepass: 0,
            email_verity: 1,
            lang: zh ? 'zh' : 'en',
            token: 'demo-showcase-token-2026',
            task_dialog_id: 5001,
            department_owner: true,
            managed_departments: [{id: 1, name: T('产品研发中心', 'Product & Engineering'), parent_id: 0, owner_userid: 101, deputy_userids: [103]}],
        },
        {
            userid: 102,
            email: 'maya@dootask.com',
            nickname: T('苏禾', 'Maya Su'),
            profession: T('设计总监', 'Design Lead'),
            department: [1],
            department_name: T('产品设计组', 'Design Studio'),
            userimg: AVATARS[102],
            bot: 0,
            az: T('S', 'M'),
            pinyin: T('suhe', 'MayaSu'),
            line_at: fmtDate(0, '10:28:00'),
            disable_at: null,
            online: true,
        },
        {
            userid: 103,
            email: 'ethan@dootask.com',
            nickname: T('陈默', 'Ethan Chen'),
            profession: T('前端架构师', 'Staff Frontend'),
            department: [1],
            department_name: T('前端架构组', 'Frontend Core'),
            userimg: AVATARS[103],
            bot: 0,
            az: T('C', 'E'),
            pinyin: T('chenmo', 'EthanChen'),
            line_at: fmtDate(0, '10:25:00'),
            disable_at: null,
            online: true,
        },
        {
            userid: 104,
            email: 'chloe@dootask.com',
            nickname: T('许晴', 'Chloe Xu'),
            profession: T('AI 工程师', 'AI Engineer'),
            department: [1],
            department_name: T('智能引擎组', 'AI Platform'),
            userimg: AVATARS[104],
            bot: 0,
            az: T('X', 'C'),
            pinyin: T('xuqing', 'ChloeXu'),
            line_at: fmtDate(0, '10:20:00'),
            disable_at: null,
            online: true,
        },
        {
            userid: 105,
            email: 'noah@dootask.com',
            nickname: T('陆远', 'Noah Lu'),
            profession: T('后端负责人', 'Backend Lead'),
            department: [1],
            department_name: T('平台架构组', 'Platform Backend'),
            userimg: AVATARS[105],
            bot: 0,
            az: T('L', 'N'),
            pinyin: T('luyuan', 'NoahLu'),
            line_at: fmtDate(0, '10:15:00'),
            disable_at: null,
            online: true,
        },
        {
            userid: 106,
            email: 'hannah@dootask.com',
            nickname: T('温宁', 'Hannah Wen'),
            profession: T('客户成功', 'Customer Success'),
            department: [2],
            department_name: T('增长与客户成功', 'Growth & CS'),
            userimg: AVATARS[106],
            bot: 0,
            az: T('W', 'H'),
            pinyin: T('wenning', 'HannahWen'),
            line_at: fmtDate(0, '09:50:00'),
            disable_at: null,
            online: false,
        },
        {
            userid: 901,
            email: 'ai-assistant@dootask.com',
            nickname: T('AI 助手', 'AI Assistant'),
            profession: T('团队默认智能助手', 'Workspace AI Copilot'),
            department: [],
            department_name: '',
            userimg: AVATARS[901],
            bot: 1,
            az: 'A',
            pinyin: 'AIAssistant',
            line_at: fmtDate(0, '10:30:00'),
            disable_at: null,
            online: true,
        },
        {
            userid: 902,
            email: 'pm-agent@dootask.com',
            nickname: T('项目交付官', 'Release Copilot'),
            profession: T('AI 员工 · 风险巡检与排期', 'AI Employee · Release Ops'),
            department: [],
            department_name: '',
            userimg: AVATARS[902],
            bot: 1,
            az: 'R',
            pinyin: 'ReleaseCopilot',
            line_at: fmtDate(0, '10:30:00'),
            disable_at: null,
            online: true,
        },
    ]

    const priorities = [
        {name: T('重要且紧急', 'Urgent & Important'), color: '#ef4444', days: 1, priority: 1, is_default: 0},
        {name: T('重要不紧急', 'High Priority'), color: '#f59e0b', days: 3, priority: 2, is_default: 1},
        {name: T('紧急不重要', 'Normal'), color: '#3b82f6', days: 2, priority: 3, is_default: 0},
        {name: T('常规事项', 'Low'), color: '#84c56a', days: 5, priority: 4, is_default: 0},
    ]

    const projects = [
        {
            id: 1001,
            name: T('🚀 DooTask v2.0 发布', '🚀 DooTask v2.0 Launch'),
            desc: T('新一代 Vue 3 前端、AI 员工体系与微应用协议 2.0 协同交付', 'Next-gen Vue 3 workspace, AI Employees, and Microapp Protocol v2 launch'),
            userid: 101,
            personal: 0,
            dialog_id: 5001,
            archived_at: null,
            created_at: fmtDate(-30, '09:00:00'),
            updated_at: fmtDate(0, '10:20:00'),
            owner: 1,
            top_at: fmtDate(-1, '09:00:00'),
            sort: 1,
            owner_userid: 101,
            deputy_userids: [102, 103],
            department_readonly: false,
            task_num: 12,
            task_complete: 7,
            task_percent: 58,
            task_my_num: 6,
            task_my_complete: 3,
            task_my_percent: 50,
            project_user: [101, 102, 103, 104, 105, 106].map((uid, i) => ({id: i + 1, project_id: 1001, userid: uid, owner: uid === 101 ? 1 : 0})),
        },
        {
            id: 1002,
            name: T('✨ AI 员工与记忆引擎', '✨ AI Employees & Memory'),
            desc: T('专属角色、长期记忆、主动触达与项目风险自动巡检', 'Custom AI roles, persistent memory, proactive digests & risk radar'),
            userid: 104,
            personal: 0,
            dialog_id: 5002,
            archived_at: null,
            created_at: fmtDate(-25, '09:00:00'),
            updated_at: fmtDate(0, '09:40:00'),
            owner: 1,
            top_at: null,
            sort: 2,
            owner_userid: 104,
            deputy_userids: [101],
            department_readonly: false,
            task_num: 8,
            task_complete: 6,
            task_percent: 75,
            task_my_num: 3,
            task_my_complete: 2,
            task_my_percent: 67,
            project_user: [101, 104, 105].map((uid, i) => ({id: 20 + i, project_id: 1002, userid: uid, owner: uid === 104 ? 1 : 0})),
        },
        {
            id: 1003,
            name: T('🎨 品牌设计与官网改版', '🎨 Brand & Website Refresh'),
            desc: T('全新设计系统、深色模式规范与官网交互升级', 'Design token system, dark theme polish & marketing site launch'),
            userid: 102,
            personal: 0,
            dialog_id: 5003,
            archived_at: null,
            created_at: fmtDate(-20, '09:00:00'),
            updated_at: fmtDate(-1, '18:00:00'),
            owner: 0,
            top_at: null,
            sort: 3,
            owner_userid: 102,
            deputy_userids: [],
            department_readonly: false,
            task_num: 6,
            task_complete: 4,
            task_percent: 67,
            task_my_num: 2,
            task_my_complete: 1,
            task_my_percent: 50,
            project_user: [101, 102, 103, 106].map((uid, i) => ({id: 30 + i, project_id: 1003, userid: uid, owner: uid === 102 ? 1 : 0})),
        },
        {
            id: 1004,
            name: T('🧩 企业微应用生态', '🧩 Microapp Ecosystem'),
            desc: T('审批、OKR、CRM、KPI、资产管理等官方应用体验统一', 'Unified Approval, OKR, CRM, KPI & Asset Hub plugin experience'),
            userid: 105,
            personal: 0,
            dialog_id: 5004,
            archived_at: null,
            created_at: fmtDate(-18, '09:00:00'),
            updated_at: fmtDate(-1, '16:10:00'),
            owner: 0,
            top_at: null,
            sort: 4,
            owner_userid: 105,
            deputy_userids: [],
            department_readonly: false,
            task_num: 10,
            task_complete: 8,
            task_percent: 80,
            task_my_num: 2,
            task_my_complete: 2,
            task_my_percent: 100,
            project_user: [101, 103, 105].map((uid, i) => ({id: 40 + i, project_id: 1004, userid: uid, owner: uid === 105 ? 1 : 0})),
        },
        {
            id: 1005,
            name: T('📈 Q4 客户成功与增长', '📈 Q4 Customer Growth'),
            desc: T('大客户部署落地、最佳实践模板与社区运营', 'Enterprise onboarding, template gallery & community operations'),
            userid: 106,
            personal: 0,
            dialog_id: 5005,
            archived_at: null,
            created_at: fmtDate(-12, '09:00:00'),
            updated_at: fmtDate(-2, '14:20:00'),
            owner: 0,
            top_at: null,
            sort: 5,
            owner_userid: 106,
            deputy_userids: [],
            department_readonly: false,
            task_num: 5,
            task_complete: 2,
            task_percent: 40,
            task_my_num: 1,
            task_my_complete: 0,
            task_my_percent: 0,
            project_user: [101, 106].map((uid, i) => ({id: 50 + i, project_id: 1005, userid: uid, owner: uid === 106 ? 1 : 0})),
        },
    ]

    const columns = [
        {id: 2001, project_id: 1001, name: T('需求规划', 'Backlog'), color: '#64748b', sort: 1},
        {id: 2002, project_id: 1001, name: T('设计评审', 'In Design'), color: '#8b5cf6', sort: 2},
        {id: 2003, project_id: 1001, name: T('研发进行中', 'In Progress'), color: '#3b82f6', sort: 3},
        {id: 2004, project_id: 1001, name: T('验收发布', 'Ready to Ship'), color: '#10b981', sort: 4},
        {id: 2011, project_id: 1002, name: T('核心能力', 'Core'), color: '#8b5cf6', sort: 1},
        {id: 2012, project_id: 1002, name: T('灰度验证', 'Beta'), color: '#10b981', sort: 2},
    ]

    function mkTask({
        id, parent_id = 0, project_id = 1001, column_id = 2001, name, desc = '',
        startOff = -2, endOff = 2, pIdx = 1, owners = [101], assists = [],
        tags = [], sub_num = 0, sub_complete = 0, file_num = 0, msg_num = 0,
        percent = 0, complete = false, today = false, color = '',
    }) {
        const p = priorities[pIdx]
        const task_user = [
            ...owners.map((u, i) => ({id: id * 10 + i, project_id, task_id: id, task_pid: parent_id || id, userid: u, owner: 1})),
            ...assists.map((u, i) => ({id: id * 10 + 5 + i, project_id, task_id: id, task_pid: parent_id || id, userid: u, owner: 0})),
        ]
        return {
            id,
            parent_id,
            project_id,
            column_id,
            dialog_id: 7000 + id,
            flow_item_id: 0,
            flow_item_name: '',
            name,
            color,
            desc,
            start_at: fmtDate(startOff, '09:30:00'),
            end_at: fmtDate(endOff, '18:00:00'),
            archived_at: null,
            archived_userid: 0,
            archived_follow: 0,
            complete_at: complete ? fmtDate(-1, '17:30:00') : null,
            userid: owners[0],
            visibility: 1,
            p_level: p.priority,
            p_name: p.name,
            p_color: p.color,
            sort: id % 100,
            loop: '',
            loop_at: null,
            created_at: fmtDate(startOff - 1, '10:00:00'),
            updated_at: fmtDate(0, '09:30:00'),
            deleted_at: null,
            owner: owners.includes(101) ? 1 : 0,
            assist: assists.includes(101) ? 1 : 0,
            today,
            overdue: false,
            task_user,
            task_tag: tags.map((t, idx) => ({id: id * 10 + idx, name: t.name, color: t.color})),
            department_readonly: false,
            file_num,
            msg_num,
            sub_num,
            sub_complete,
            percent,
        }
    }

    const TAG = {
        ai: {name: T('AI 引擎', 'AI Engine'), color: '#8b5cf6'},
        ui: {name: T('设计系统', 'Design System'), color: '#ec4899'},
        fe: {name: T('Vue 3', 'Vue 3'), color: '#10b981'},
        be: {name: T('核心架构', 'Architecture'), color: '#3b82f6'},
        app: {name: T('移动端', 'Mobile App'), color: '#f59e0b'},
        ship: {name: T('里程碑', 'Milestone'), color: '#06b6d4'},
    }

    const tasks = [
        // Column 1: Backlog
        mkTask({
            id: 3001, column_id: 2001,
            name: T('企业多工作区快速切换方案', 'Multi-Workspace Fast Switcher'),
            startOff: 1, endOff: 5, pIdx: 2, owners: [101], assists: [102],
            tags: [TAG.ui], msg_num: 3, percent: 15,
        }),
        mkTask({
            id: 3002, column_id: 2001,
            name: T('插件市场 Webhook 自动化触发器', 'Plugin Marketplace Webhook Triggers'),
            startOff: 2, endOff: 7, pIdx: 3, owners: [105], assists: [104],
            tags: [TAG.be], file_num: 1, percent: 0,
        }),
        mkTask({
            id: 3003, column_id: 2001,
            name: T('客户端离线草稿与断点续传优化', 'Offline Drafts & Resumable Upload'),
            startOff: 3, endOff: 8, pIdx: 3, owners: [103],
            tags: [TAG.fe, TAG.app], percent: 0,
        }),

        // Column 2: In Design
        mkTask({
            id: 3004, column_id: 2002,
            name: T('深色主题高对比度语义色板定稿', 'Dark Mode Semantic Token Polish'),
            startOff: -3, endOff: 1, pIdx: 1, owners: [102], assists: [101, 103],
            tags: [TAG.ui], sub_num: 4, sub_complete: 3, file_num: 3, msg_num: 8, percent: 75, today: true,
        }),
        mkTask({
            id: 3005, column_id: 2002,
            name: T('移动端手势侧滑与浮窗交互规范', 'Mobile Gesture & Floating Sheet Spec'),
            startOff: -2, endOff: 2, pIdx: 2, owners: [102, 103],
            tags: [TAG.ui, TAG.app], sub_num: 3, sub_complete: 2, file_num: 2, msg_num: 5, percent: 65,
        }),
        mkTask({
            id: 3006, column_id: 2002,
            name: T('甘特图关键路径与里程碑高亮视图', 'Gantt Critical Path & Milestone View'),
            startOff: -1, endOff: 4, pIdx: 2, owners: [102], assists: [101],
            tags: [TAG.ui, TAG.fe], file_num: 1, msg_num: 2, percent: 40,
        }),

        // Column 3: In Progress (Main featured task 3007!)
        mkTask({
            id: 3007, column_id: 2003,
            name: T('AI 员工长期记忆与主动触达上线', 'AI Employee Memory & Proactive Digest'),
            desc: T('支持 AI 员工按项目自动沉淀团队记忆、生成每日行动简报并巡检逾期风险。', 'Persistent team memory, daily executive briefing, and automated project risk radar.'),
            startOff: -4, endOff: 1, pIdx: 0, owners: [101, 104], assists: [103, 105],
            tags: [TAG.ai, TAG.ship], sub_num: 4, sub_complete: 3, file_num: 2, msg_num: 12, percent: 80, today: true,
        }),
        mkTask({
            id: 3008, column_id: 2003,
            name: T('微应用窗口协议 v2 与应用令牌鉴权', 'Microapp Window Protocol v2 & AppToken'),
            startOff: -5, endOff: 2, pIdx: 0, owners: [105, 103], assists: [101],
            tags: [TAG.be, TAG.fe], sub_num: 5, sub_complete: 4, file_num: 2, msg_num: 9, percent: 85, today: true,
        }),
        mkTask({
            id: 3009, column_id: 2003,
            name: T('Electron 桌面端多标签与截图标注', 'Electron Multi-Tab & Screenshot Tool'),
            startOff: -3, endOff: 3, pIdx: 1, owners: [103], assists: [102],
            tags: [TAG.fe], sub_num: 3, sub_complete: 2, msg_num: 6, percent: 70, today: true,
        }),

        // Column 4: Ready to Ship
        mkTask({
            id: 3010, column_id: 2004,
            name: T('Vue 3 + Tailwind v4 全量页面性能验收', 'Vue 3 + Tailwind v4 Performance Audit'),
            startOff: -6, endOff: 0, pIdx: 1, owners: [103, 101],
            tags: [TAG.fe, TAG.ship], sub_num: 6, sub_complete: 6, file_num: 2, msg_num: 14, percent: 100, today: true,
        }),
        mkTask({
            id: 3011, column_id: 2004,
            name: T('WebDAV 企业网盘元数据锁与权限校验', 'WebDAV Metadata Lock & ACL Verification'),
            startOff: -7, endOff: 0, pIdx: 2, owners: [105], assists: [106],
            tags: [TAG.be], sub_num: 3, sub_complete: 3, msg_num: 4, percent: 95,
        }),
        mkTask({
            id: 3012, column_id: 2004,
            name: T('官方 10 款微应用 SDK 3.2 统一升级', 'Upgrade 10 Official Plugins to SDK 3.2'),
            startOff: -5, endOff: 0, pIdx: 1, owners: [101, 105], assists: [106],
            tags: [TAG.ship], sub_num: 10, sub_complete: 10, file_num: 1, msg_num: 7, percent: 100,
        }),

        // Project 1002-1005 tasks (for Dashboard & rich Calendar month coverage across weeks 2-4)
        mkTask({
            id: 3021, project_id: 1002, column_id: 2011,
            name: T('AI 助手块时间线与工具确认流打磨', 'AI Block Timeline & Tool Approval Flow'),
            startOff: -2, endOff: 3, pIdx: 1, owners: [104, 101],
            tags: [TAG.ai], sub_num: 3, sub_complete: 2, msg_num: 5, percent: 70, today: true,
        }),
        mkTask({
            id: 3022, project_id: 1003, column_id: 2012,
            name: T('产品官网新视觉与互动案例上线', 'New Marketing Site & Interactive Demos'),
            startOff: 4, endOff: 9, pIdx: 2, owners: [102, 106], assists: [101],
            tags: [TAG.ui], file_num: 4, msg_num: 6, percent: 55,
        }),
        mkTask({
            id: 3023, project_id: 1004, column_id: 2012,
            name: T('企业审批与 OKR 插件联合发布准备', 'Approval & OKR Plugin Launch Prep'),
            startOff: 6, endOff: 10, pIdx: 1, owners: [101, 105],
            tags: [TAG.ship], percent: 45,
        }),
        mkTask({
            id: 3024, project_id: 1002, column_id: 2011,
            name: T('AI 员工多模态文档理解内测', 'AI Employee Multimodal Doc Beta'),
            startOff: 11, endOff: 15, pIdx: 2, owners: [101, 104],
            tags: [TAG.ai], percent: 30,
        }),
        mkTask({
            id: 3025, project_id: 1005, column_id: 2012,
            name: T('大客户私有化部署最佳实践工作坊', 'Enterprise Self-Hosted Workshop'),
            startOff: 14, endOff: 18, pIdx: 3, owners: [106, 101],
            tags: [TAG.ship], percent: 20,
        }),
        mkTask({
            id: 3026, project_id: 1003, column_id: 2012,
            name: T('2027 Q1 产品路线图全员评审会', '2027 Q1 Product Roadmap Review'),
            startOff: 19, endOff: 22, pIdx: 0, owners: [101, 102, 103],
            tags: [TAG.ship], percent: 10,
        }),
        mkTask({
            id: 3027, project_id: 1004, column_id: 2012,
            name: T('微应用开放平台开发者文档 3.0 发布', 'Microapp Developer Docs 3.0 Release'),
            startOff: 24, endOff: 27, pIdx: 2, owners: [101, 103],
            tags: [TAG.be], percent: 15,
        }),

        // Subtasks of Featured Task 3007
        mkTask({
            id: 3071, parent_id: 3007, column_id: 2003,
            name: T('完成记忆提取管道与项目关注点存储表', 'Build memory extraction pipeline & focus schema'),
            startOff: -4, endOff: -2, pIdx: 1, owners: [104], complete: true, percent: 100,
        }),
        mkTask({
            id: 3072, parent_id: 3007, column_id: 2003,
            name: T('实现每日 9:00 主动简报与卡片操作回写', 'Implement 9:00 AM proactive digest & card actions'),
            startOff: -3, endOff: -1, pIdx: 1, owners: [105], complete: true, percent: 100,
        }),
        mkTask({
            id: 3073, parent_id: 3007, column_id: 2003,
            name: T('前端仪表盘接入 AI 今日聚焦横幅与跳转', 'Integrate AI Today Focus banner in Dashboard'),
            startOff: -2, endOff: 0, pIdx: 1, owners: [103], complete: true, percent: 100,
        }),
        mkTask({
            id: 3074, parent_id: 3007, column_id: 2003,
            name: T('完成企业权限分级（只读/自动/完全）回归测试', 'Run permission mode (ro/auto/full) regression tests'),
            startOff: 0, endOff: 1, pIdx: 0, owners: [101], complete: false, percent: 40, today: true,
        }),
    ]

    const taskDetailContent = zh
        ? `<h3>🎯 目标与核心能力</h3><p>为每个项目配置专属 <strong>AI 员工</strong>，在保护企业权限边界的前提下，自动沉淀项目记忆、每日推送待办聚焦简报，并在群聊与任务详情内直接协助拆解和推进交付。</p><ul><li><strong>长期记忆</strong>：自动识别决策结论与截止日期变更，支持成员一键查看与清理。</li><li><strong>主动触达</strong>：每天 09:00 汇总今日高优任务与风险项，支持直接「提醒负责人」或「一键生成周报」。</li><li><strong>分级授权</strong>：支持只读 / 自动 / 完全三种模式，高风险写操作需发起人显式确认。</li></ul>`
        : `<h3>🎯 Objectives & Capabilities</h3><p>Equip every project with dedicated <strong>AI Employees</strong> that retain team memory, deliver daily focus briefings, and proactively surface delivery risks inside chat and tasks.</p><ul><li><strong>Persistent Memory</strong>: Automatically captures key decisions and schedule updates with full transparency.</li><li><strong>Proactive Briefings</strong>: Daily 9:00 AM digest with one-click follow-ups and weekly report drafts.</li><li><strong>Permission Modes</strong>: Supports Read-Only, Auto, and Full modes with explicit confirmation on high-risk actions.</li></ul>`

    const taskDetailFiles = [
        {id: 801, task_id: 3007, name: T('AI员工架构设计方案_v2.pdf', 'AI_Employee_Architecture_v2.pdf'), ext: 'pdf', size: 2480120, userid: 104, created_at: fmtDate(-2, '14:20:00')},
        {id: 802, task_id: 3007, name: T('主动触达卡片交互规范.fig', 'Proactive_Cards_Spec.fig'), ext: 'fig', size: 5120400, userid: 102, created_at: fmtDate(-1, '16:45:00')},
    ]

    // Dialogs (Messenger)
    const dialogs = [
        {
            id: 5001, type: 'group', group_type: 'project', session_id: 0,
            name: T('🚀 DooTask v2.0 发布', '🚀 DooTask v2.0 Launch'),
            avatar: '', owner_id: 101, link_id: 1001, top_userid: 101, top_msg_id: 0,
            created_at: fmtDate(-30, '09:00:00'), updated_at: fmtDate(0, '10:28:00'), deleted_at: null,
            top_at: fmtDate(-1, '09:00:00'), last_at: fmtDate(0, '10:28:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(0, '10:28:00'), user_ms: Date.now() - 120000,
            unread: 0, unread_one: 0, mention: 0, mention_ids: [],
            people: 7, people_user: 6, people_bot: 1, todo_num: 1,
            last_msg: {
                id: 9106, userid: 103, type: 'text',
                msg: {text: T('刚测完深色模式和 10 款插件的窗口适配，首屏渲染压到了 180ms 以内 ✨', 'Dark mode & all 10 plugins verified — first paint is under 180ms ✨')},
                emoji: [], created_at: fmtDate(0, '10:28:00'), percentage: 100,
            },
            pinyin: 'DooTaskv2', quick_msgs: [],
            dialog_user: {id: 1, dialog_id: 5001, userid: 101, role: 1, bot: 0, top_at: fmtDate(-1, '09:00:00'), last_at: fmtDate(0, '10:28:00')},
        },
        {
            id: 5010, type: 'user', group_type: '', session_id: 0,
            name: T('AI 助手', 'AI Assistant'),
            avatar: AVATARS[901], owner_id: 0, link_id: 0, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-20, '09:00:00'), updated_at: fmtDate(0, '09:00:00'), deleted_at: null,
            top_at: fmtDate(-2, '09:00:00'), last_at: fmtDate(0, '09:00:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(0, '09:00:00'), user_ms: Date.now() - 3600000,
            unread: 1, unread_one: 9201, mention: 0, mention_ids: [],
            people: 2, people_user: 1, people_bot: 1, todo_num: 0,
            last_msg: {
                id: 9201, userid: 901, type: 'text',
                msg: {text: T('早安！今日有 4 项核心发布任务待推进，已为你整理好优先级简报', 'Morning! 4 launch milestones ready for today — briefing prepared.')},
                emoji: [], created_at: fmtDate(0, '09:00:00'), percentage: 100,
            },
            pinyin: 'AIAssistant', quick_msgs: [],
            dialog_user: {id: 2, dialog_id: 5010, userid: 901, role: 0, bot: 1, top_at: fmtDate(-2, '09:00:00'), last_at: fmtDate(0, '09:00:00')},
        },
        {
            id: 5002, type: 'group', group_type: 'project', session_id: 0,
            name: T('✨ AI 员工与记忆引擎', '✨ AI Employees & Memory'),
            avatar: '', owner_id: 104, link_id: 1002, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-25, '09:00:00'), updated_at: fmtDate(0, '10:05:00'), deleted_at: null,
            top_at: null, last_at: fmtDate(0, '10:05:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(0, '10:05:00'), user_ms: Date.now() - 1500000,
            unread: 2, unread_one: 9202, mention: 1, mention_ids: [9202],
            people: 4, people_user: 3, people_bot: 1, todo_num: 0,
            last_msg: {
                id: 9202, userid: 104, type: 'text',
                msg: {text: T('@林舟 权限分级回归全部 17/17 通过，可以合并主干了', '@Alex Lin All 17/17 permission mode tests passed, ready to merge!')},
                emoji: [], created_at: fmtDate(0, '10:05:00'), percentage: 100,
            },
            pinyin: 'AIEmployee', quick_msgs: [],
            dialog_user: {id: 3, dialog_id: 5002, userid: 101, role: 0, bot: 0},
        },
        {
            id: 5011, type: 'user', group_type: '', session_id: 0,
            name: T('苏禾', 'Maya Su'),
            avatar: AVATARS[102], owner_id: 0, link_id: 0, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-15, '09:00:00'), updated_at: fmtDate(0, '09:42:00'), deleted_at: null,
            top_at: null, last_at: fmtDate(0, '09:42:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(0, '09:42:00'), user_ms: Date.now() - 2800000,
            unread: 0, unread_one: 0, mention: 0, mention_ids: [],
            people: 2, people_user: 2, people_bot: 0, todo_num: 0,
            last_msg: {
                id: 9203, userid: 102, type: 'text',
                msg: {text: T('深色模式的色板和微应用标题栏间距终稿已同步到文件库 🎨', 'Final dark mode tokens & microapp header specs uploaded to Files 🎨')},
                emoji: [], created_at: fmtDate(0, '09:42:00'), percentage: 100,
            },
            pinyin: 'suhe', quick_msgs: [],
            dialog_user: {id: 4, dialog_id: 5011, userid: 102, role: 0, bot: 0},
        },
        {
            id: 5003, type: 'group', group_type: 'project', session_id: 0,
            name: T('🎨 品牌设计与官网改版', '🎨 Brand & Website Refresh'),
            avatar: '', owner_id: 102, link_id: 1003, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-20, '09:00:00'), updated_at: fmtDate(-1, '17:50:00'), deleted_at: null,
            top_at: null, last_at: fmtDate(-1, '17:50:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(-1, '17:50:00'), user_ms: Date.now() - 50000000,
            unread: 0, unread_one: 0, mention: 0, mention_ids: [],
            people: 4, people_user: 4, people_bot: 0, todo_num: 0,
            last_msg: {
                id: 9204, userid: 106, type: 'text',
                msg: {text: T('新版案例展示页的文案已校对完成，下午发预发布环境', 'Case study copy proofread, staging deploy this afternoon.')},
                emoji: [], created_at: fmtDate(-1, '17:50:00'), percentage: 100,
            },
            pinyin: 'brand', quick_msgs: [],
            dialog_user: {id: 5, dialog_id: 5003, userid: 101, role: 0, bot: 0},
        },
        {
            id: 5012, type: 'user', group_type: '', session_id: 0,
            name: T('陈默', 'Ethan Chen'),
            avatar: AVATARS[103], owner_id: 0, link_id: 0, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-10, '09:00:00'), updated_at: fmtDate(-1, '16:20:00'), deleted_at: null,
            top_at: null, last_at: fmtDate(-1, '16:20:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(-1, '16:20:00'), user_ms: Date.now() - 60000000,
            unread: 0, unread_one: 0, mention: 0, mention_ids: [],
            people: 2, people_user: 2, people_bot: 0, todo_num: 0,
            last_msg: {
                id: 9205, userid: 103, type: 'text',
                msg: {text: T('Vitest 865 个单测和 Playwright 端到端全绿通过 ✅', 'All 865 Vitest tests & Playwright E2E suites are green ✅')},
                emoji: [], created_at: fmtDate(-1, '16:20:00'), percentage: 100,
            },
            pinyin: 'chenmo', quick_msgs: [],
            dialog_user: {id: 6, dialog_id: 5012, userid: 103, role: 0, bot: 0},
        },
        {
            id: 5013, type: 'user', group_type: '', session_id: 0,
            name: T('陆远', 'Noah Lu'),
            avatar: AVATARS[105], owner_id: 0, link_id: 0, top_userid: 0, top_msg_id: 0,
            created_at: fmtDate(-8, '09:00:00'), updated_at: fmtDate(-1, '15:10:00'), deleted_at: null,
            top_at: null, last_at: fmtDate(-1, '15:10:00'),
            mark_unread: 0, silence: 0, hide: 0, color: null,
            user_at: fmtDate(-1, '15:10:00'), user_ms: Date.now() - 68000000,
            unread: 0, unread_one: 0, mention: 0, mention_ids: [],
            people: 2, people_user: 2, people_bot: 0, todo_num: 0,
            last_msg: {
                id: 9206, userid: 105, type: 'text',
                msg: {text: T('10 个官方插件的 lockfile 和最低版本门禁都已经核对完毕', 'All 10 official plugin lockfiles & version gates verified.')},
                emoji: [], created_at: fmtDate(-1, '15:10:00'), percentage: 100,
            },
            pinyin: 'luyuan', quick_msgs: [],
            dialog_user: {id: 7, dialog_id: 5013, userid: 105, role: 0, bot: 0},
        },
    ]

    function mkMsg({id, dialog_id = 5001, userid, type = 'text', msg, created_at, bot = 0, emoji = [], reply_id = 0, reply_data = null, percentage = 100}) {
        return {
            id, dialog_id, dialog_type: dialog_id === 5001 ? 'group' : 'user', session_id: 0,
            userid, type, mtype: type, msg, emoji,
            read: 1, send: 1, tag: 0, todo: 0, link: 0, modify: 0, bot,
            reply_num: 0, reply_id, reply_data, forward_id: 0, forward_num: 0,
            created_at, deleted_at: null, mention: 0, dot: 0, read_at: created_at, percentage,
        }
    }

    const groupMessages = [
        mkMsg({
            id: 9101, userid: 102, created_at: fmtDate(0, '09:35:00'),
            msg: {text: T('大家早！Vue 3 新版的深色模式和图标规范已经全部走查完毕，整体质感比之前提升了一大截 🎨', 'Morning team! Completed the final dark mode & iconography pass for Vue 3 — feels super crisp 🎨')},
            emoji: [{symbol: '🔥', userids: [101, 103, 104]}, {symbol: '👏', userids: [105]}],
        }),
        mkMsg({
            id: 9102, userid: 104, created_at: fmtDate(0, '09:48:00'),
            msg: {text: T('AI 员工的长期记忆和每日主动简报也在预发环境跑通了，@项目交付官 帮大家整理一下今天待收口的发布任务吧', 'AI Employee memory & proactive daily briefings are live on staging. @Release Copilot please summarize today’s launch checklist!')},
        }),
        mkMsg({
            id: 9103, userid: 902, bot: 1, created_at: fmtDate(0, '09:49:00'),
            msg: {
                text: T(
                    '已扫描「DooTask v2.0 发布」当前进度（整体完成度 82%，无逾期阻塞项）：\n\n✅ Vue 3 + Tailwind v4 全量性能验收已通过\n✅ 10 款官方微应用已统一升级至 @dootask/tools 3.2\n🔄 剩余 2 项收口：AI 员工权限回归（林舟）、桌面端多标签终测（陈默）\n\n预计今日 17:00 准时切入正式发版窗口 🚀',
                    'Scanned "DooTask v2.0 Launch" status (82% complete, zero overdue blockers):\n\n✅ Vue 3 + Tailwind v4 performance audit passed\n✅ All 10 official microapps upgraded to @dootask/tools 3.2\n🔄 2 final checks: AI permission QA (Alex), Electron multi-tab QA (Ethan)\n\nOn track for today’s 5:00 PM release window 🚀',
                ),
            },
            emoji: [{symbol: '🚀', userids: [101, 102, 103, 104, 105]}],
        }),
        mkMsg({
            id: 9104, userid: 105, created_at: fmtDate(0, '10:08:00'),
            msg: {text: T('太省心了！我这边微应用协议 v2 的 AppToken 鉴权和 WebDAV 锁机制已经全部合入主干，数据库迁移脚本也通过了双倍数据量压测。', 'Awesome! Microapp Protocol v2 AppToken auth and WebDAV locks are merged, and all 12 migrations passed load testing.')},
        }),
        mkMsg({
            id: 9105, userid: 101, created_at: fmtDate(0, '10:16:00'),
            msg: {text: T('赞！@陈默 桌面端多标签和截图工具的最终包测完在群里同步一下，我们下午按「应用商店 → 10 款插件 → 客户端 → 主程序」顺序一次性推进上线。', 'Nice! @Ethan Chen let us know once the final Electron multi-tab & screenshot build is verified — we’ll ship in order this afternoon.')},
            emoji: [{symbol: '👌', userids: [103, 105]}],
        }),
        mkMsg({
            id: 9106, userid: 103, created_at: fmtDate(0, '10:28:00'),
            msg: {text: T('刚测完深色模式和 10 款插件的窗口适配，首屏渲染压到了 180ms 以内，随时可以发版 ✨', 'Dark mode & all 10 plugin windows verified — first paint is under 180ms, ready to ship anytime ✨')},
            emoji: [{symbol: '🎉', userids: [101, 102, 104, 106]}],
        }),
    ]

    // Task detail discussion messages for task 3007 (dialog_id 10007)
    const taskDiscussionMessages = [
        mkMsg({
            id: 9501, dialog_id: 10007, userid: 104, created_at: fmtDate(-1, '15:10:00'),
            msg: {text: T('记忆提取管道已经上线预发环境，会自动过滤闲聊只保留项目决策和截止时间变更。', 'Memory extraction pipeline is on staging — filters chatter and retains key decisions & deadlines.')},
        }),
        mkMsg({
            id: 9502, dialog_id: 10007, userid: 102, created_at: fmtDate(-1, '16:45:00'),
            msg: {text: T('主动触达卡片的视觉和深色模式适配已上传附件，支持直接在气泡里一键提醒负责人。', 'Uploaded updated card specs with dark mode support and one-click follow-up buttons.')},
        }),
        mkMsg({
            id: 9503, dialog_id: 10007, userid: 101, created_at: fmtDate(0, '10:02:00'),
            msg: {text: T('收到！权限分级（只读/自动/完全）回归跑完我就把最后一个子任务勾掉。', 'Got it! Checking off the final subtask right after permission mode regression finishes.')},
        }),
    ]

    // AI Assistant Floating Window conversation (rich Agent blocks: reasoning + tools + task_list card + text!)
    const aiChatOpen = {
        dialog_id: 5010,
        session: {id: 601, title: T('梳理 v2.0 发布前收口事项', 'v2.0 Pre-Release Checklist'), created_at: fmtDate(0, '10:15:00')},
        messages: [
            {
                id: 8001, session_id: 601, role: 'user', status: 'done', model: null, error: null, feedback: null,
                created_at: fmtDate(0, '10:15:00'),
                parts: [{type: 'text', id: 'u1', text: T('帮我梳理今天待收口的高优发布任务', 'Summarize today’s high-priority launch tasks.')}],
            },
            {
                id: 8002, session_id: 601, role: 'assistant', status: 'done', model: 'DeepSeek Flash', error: null, feedback: 'like',
                created_at: fmtDate(0, '10:15:12'),
                parts: [
                    {
                        type: 'reasoning', id: 'r1',
                        text: T('查询项目「DooTask v2.0 发布」下进行中的高优任务并核对进度。', 'Query active high-priority tasks in "DooTask v2.0 Launch".'),
                        started_at: 1764728100, ended_at: 1764728103,
                    },
                    {
                        type: 'tool', id: 't1', name: 'list_tasks',
                        title: T('查询项目任务', 'List project tasks'),
                        args: JSON.stringify({project_id: 1001, status: 'unfinished'}),
                        status: 'done', started_at: 1764728103,
                        result: '{"total": 9, "today": 3}',
                    },
                    {
                        type: 'tool', id: 't2', name: 'analyze_risks',
                        title: T('巡检进度与依赖风险', 'Analyze schedule & risks'),
                        args: JSON.stringify({project_id: 1001}),
                        status: 'done', started_at: 1764728105,
                        result: '{"overdue": 0, "ready": 3}',
                    },
                    {
                        type: 'text', id: 'tx1',
                        text: T(
                            '今日重点收口 **3 项任务**（零逾期，推进健康）：',
                            '**3 priority launch tasks** for today (zero blockers):',
                        ),
                    },
                    {
                        type: 'card', id: 'c1', card: 'task_list',
                        data: {
                            tasks: [
                                {
                                    id: 3007,
                                    name: T('AI 员工长期记忆与主动触达上线', 'AI Employee Memory & Proactive Digest'),
                                    note: T('权限分级回归中 · 子任务 3/4', 'Permission QA · 3/4 subtasks'),
                                    project: T('🚀 DooTask v2.0 发布', '🚀 DooTask v2.0 Launch'),
                                    end_at: fmtDate(1, '18:00:00'),
                                    complete: false, overdue: false, priority: priorities[0].name, p_color: '#ef4444',
                                },
                                {
                                    id: 3008,
                                    name: T('微应用窗口协议 v2 与应用令牌鉴权', 'Microapp Window Protocol v2 & AppToken'),
                                    note: T('AppToken 鉴权已合入 · 进度 85%', 'AppToken auth merged · 85%'),
                                    project: T('🚀 DooTask v2.0 发布', '🚀 DooTask v2.0 Launch'),
                                    end_at: fmtDate(2, '18:00:00'),
                                    complete: false, overdue: false, priority: priorities[0].name, p_color: '#ef4444',
                                },
                                {
                                    id: 3010,
                                    name: T('Vue 3 + Tailwind v4 全量页面性能验收', 'Vue 3 + Tailwind v4 Performance Audit'),
                                    note: T('全量页面已通过 · 首屏 180ms', 'Full audit passed · 180ms FCP'),
                                    project: T('🚀 DooTask v2.0 发布', '🚀 DooTask v2.0 Launch'),
                                    end_at: fmtDate(0, '18:00:00'),
                                    complete: true, overdue: false, priority: priorities[1].name, p_color: '#10b981',
                                },
                            ],
                        },
                    },
                    {
                        type: 'text', id: 'tx2',
                        text: T(
                            '建议优先完成 **#3007** 权限回归，需要我起草发布公告吗？',
                            'Finish permission QA on **#3007** next — draft the release note?',
                        ),
                    },
                ],
            },
        ],
        has_more: false,
        run: null,
    }

    // Files (Grid View — owned by 101 so all 12 show in "我的文件" with crisp native FileIcon types)
    const files = [
        {id: 4001, pid: 0, pids: '', cid: 0, name: T('产品设计资产', 'Design Assets'), type: 'folder', ext: '', size: 0, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-20, '10:00:00'), updated_at: fmtDate(0, '09:30:00'), deleted_at: null, permission: 1000},
        {id: 4002, pid: 0, pids: '', cid: 0, name: T('研发架构与规范', 'Engineering Specs'), type: 'folder', ext: '', size: 0, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-18, '11:00:00'), updated_at: fmtDate(-1, '17:20:00'), deleted_at: null, permission: 1000},
        {id: 4003, pid: 0, pids: '', cid: 0, name: T('客户成功方案库', 'Customer Playbooks'), type: 'folder', ext: '', size: 0, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-14, '14:00:00'), updated_at: fmtDate(-1, '14:15:00'), deleted_at: null, permission: 1000},
        {id: 4004, pid: 0, pids: '', cid: 0, name: T('会议纪要归档', 'Meeting Notes'), type: 'folder', ext: '', size: 0, userid: 101, share: 0, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-10, '09:00:00'), updated_at: fmtDate(0, '10:10:00'), deleted_at: null, permission: 1000},
        {id: 4005, pid: 0, pids: '', cid: 1, name: T('DooTask v2.0 产品发布方案', 'DooTask v2.0 Launch Deck'), type: 'ppt', ext: 'pptx', size: 6842000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-5, '16:00:00'), updated_at: fmtDate(0, '09:45:00'), deleted_at: null, permission: 1000},
        {id: 4006, pid: 0, pids: '', cid: 2, name: T('微应用窗口协议 v2 规范', 'Microapp Protocol v2 Spec'), type: 'word', ext: 'docx', size: 1284000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-6, '10:00:00'), updated_at: fmtDate(-1, '18:05:00'), deleted_at: null, permission: 1000},
        {id: 4007, pid: 0, pids: '', cid: 3, name: T('Q4 研发排期与预算表', 'Q4 Roadmap & Budget'), type: 'excel', ext: 'xlsx', size: 542000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-7, '15:30:00'), updated_at: fmtDate(0, '08:50:00'), deleted_at: null, permission: 1000},
        {id: 4008, pid: 0, pids: '', cid: 4, name: T('AI 员工系统架构流程图', 'AI Employee Architecture'), type: 'drawio', ext: 'drawio', size: 320000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-4, '11:20:00'), updated_at: fmtDate(-1, '16:30:00'), deleted_at: null, permission: 1000},
        {id: 4009, pid: 0, pids: '', cid: 5, name: T('产品年度路线思维导图', 'Annual Product Mindmap'), type: 'mind', ext: 'mind', size: 186000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-9, '13:00:00'), updated_at: fmtDate(-2, '11:40:00'), deleted_at: null, permission: 1000},
        {id: 4010, pid: 0, pids: '', cid: 6, name: T('v2.0 上线核对清单', 'v2.0 Release Checklist'), type: 'document', ext: 'md', size: 48200, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-2, '14:00:00'), updated_at: fmtDate(0, '10:20:00'), deleted_at: null, permission: 1000},
        {id: 4011, pid: 0, pids: '', cid: 7, name: T('品牌设计系统色板手册', 'Design System Guide'), type: 'pdf', ext: 'pdf', size: 4120000, userid: 101, share: 1, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-3, '17:00:00'), updated_at: fmtDate(-1, '15:00:00'), deleted_at: null, permission: 1000},
        {id: 4012, pid: 0, pids: '', cid: 8, name: T('主题色板样式配置', 'Theme Token Styles'), type: 'code', ext: 'css', size: 62100, userid: 101, share: 0, guest_access: 0, pshare: 0, created_id: 101, created_at: fmtDate(-1, '11:00:00'), updated_at: fmtDate(0, '09:15:00'), deleted_at: null, permission: 1000},
    ]

    // Installed Official Microapps (served via http://127.0.0.1:2222/demo-icons/<id>.svg so img renders crisply!)
    const appDefs = [
        {id: 'ai', version: '0.7.0', label: T('AI 中心', 'AI Center'), bg1: '#6366f1', bg2: '#8b5cf6', svg: '<path d="M32 16l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>'},
        {id: 'approve', version: '0.3.0', label: T('审批流程', 'Approvals'), bg1: '#10b981', bg2: '#059669', svg: '<path d="M20 33l8 8 16-18"/>'},
        {id: 'okr', version: '0.7.0', label: T('OKR 目标', 'OKR Goals'), bg1: '#f59e0b', bg2: '#ea580c', svg: '<circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="6"/>'},
        {id: 'crm', version: '0.2.0', label: T('CRM 客户', 'CRM'), bg1: '#3b82f6', bg2: '#2563eb', svg: '<circle cx="26" cy="25" r="6"/><path d="M16 44c0-6 4.5-10 10-10s10 4 10 10"/><path d="M39 22a5 5 0 010 10"/><path d="M48 44c0-4.5-3-8-7-9"/>'},
        {id: 'kpi', version: '0.2.0', label: T('绩效考核', 'KPI Review'), bg1: '#ec4899', bg2: '#db2777', svg: '<path d="M18 44V32M28 44V22M38 44V28M48 44V18"/>'},
        {id: 'asset-hub', version: '0.2.0', label: T('资产管理', 'Asset Hub'), bg1: '#06b6d4', bg2: '#0284c7', svg: '<rect x="16" y="20" width="32" height="24" rx="4"/><path d="M24 20v-4h16v4"/>'},
        {id: 'memos', version: '0.29.5', label: T('灵感笔记', 'Memos'), bg1: '#14b8a6', bg2: '#0d9488', svg: '<rect x="18" y="16" width="28" height="32" rx="4"/><path d="M25 26h14M25 34h10"/>'},
        {id: 'search', version: '29.9.1', label: T('智能搜索', 'AI Search'), bg1: '#8b5cf6', bg2: '#6d28d9', svg: '<circle cx="29" cy="29" r="11"/><path d="M37 37l10 10"/>'},
        {id: 'mcp', version: '0.2.0', label: T('MCP 服务', 'MCP Hub'), bg1: '#334155', bg2: '#0f172a', svg: '<circle cx="20" cy="32" r="4"/><circle cx="44" cy="22" r="4"/><circle cx="44" cy="42" r="4"/><path d="M24 30l16-6M24 34l16 6"/>'},
        {id: 'payslip', version: '0.2.0', label: T('工资条', 'Payslip'), bg1: '#22c55e', bg2: '#16a34a', svg: '<rect x="16" y="20" width="32" height="24" rx="4"/><circle cx="32" cy="32" r="5"/>'},
    ]
    const appIconSvgs = Object.fromEntries(appDefs.map(a => [
        a.id,
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${a.bg1}"/><stop offset="100%" stop-color="${a.bg2}"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#g)"/><g stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none">${a.svg}</g></svg>`,
    ]))
    const installedApps = appDefs.map(a => ({
        id: a.id,
        version: a.version,
        install_at: fmtDate(-10, '10:00:00'),
        menu_items: [{
            key: 'home',
            location: 'application',
            label: a.label,
            icon: `http://127.0.0.1:2222/demo-icons/${a.id}.svg`,
            url: `${a.id}/?theme={system_theme}&lang={system_lang}`,
            presentation: 'page',
            chrome: 'immersive',
            popout: true,
            external: false,
            badge_clear_on_open: true,
        }],
        extensions: null,
        permissions: [],
        origins: [],
    }))

    const proactiveToday = {
        state: 'sent',
        headline: T(
            '今日聚焦：🚀 DooTask v2.0 发布整体进度 82%，优先收口 AI 员工权限回归与深色模式定稿，预计 17:00 准时发布。',
            'Today’s Focus: 🚀 DooTask v2.0 Launch is at 82% — wrap up AI permission regression & dark mode tokens for the 5 PM release.',
        ),
        counts: {tasks: 14, overdue: 0, mentions: 1, todos: 4},
        msg_id: 9201,
        dialog_id: 5010,
    }

    const employees = [
        {
            userid: 901, name: T('AI 助手', 'AI Assistant'), avatar: AVATARS[901], preset: 'assistant',
            intro: T('团队默认智能助手：拆解任务、总结周报、检索知识库与协作问答', 'Workspace copilot: break down tasks, draft reports, search docs & assist workflows.'),
            today: {limit: 0, left: 0},
        },
        {
            userid: 902, name: T('项目交付官', 'Release Copilot'), avatar: AVATARS[902], preset: 'custom',
            intro: T('专注版本交付：自动巡检项目风险、汇总进度与跟进关键里程碑', 'Tracks release milestones, flags blockers & summarizes sprint health.'),
            today: {limit: 0, left: 0},
        },
    ]

    return {
        me: users[0],
        users,
        priorities,
        projects,
        columns,
        tasks,
        taskDetailContent,
        taskDetailFiles,
        dialogs,
        groupMessages,
        taskDiscussionMessages,
        aiChatOpen,
        files,
        appIconSvgs,
        installedApps,
        proactiveToday,
        employees,
    }
}
