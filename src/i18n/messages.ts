export const LANGUAGES = ['zh', 'en'] as const
export type Language = (typeof LANGUAGES)[number]

type MessagesShape = {
  brand: string
  nav: Record<string, string>
  hero: Record<string, string>
  about: {
    label: string
    heading: string
    bio1: string
    bio2: string
    focus: string
    skills: { frontend: string; backend: string; product: string }
  }
  projects: Record<string, string>
  contact: Record<string, string>
  form: Record<string, string>
  footer: Record<string, string>
  guestbook: Record<string, string>
}

export const messages: Record<Language, MessagesShape> = {
  zh: {
    brand: 'Portfolio',

    nav: {
      home: '首页',
      about: '关于',
      projects: '项目',
      contact: '联系',
      guestbook: '留言板',
      toggleMenu: '切换菜单',
      toggleToLight: '切换到浅色主题',
      toggleToDark: '切换到深色主题',
      toggleToEnglish: '切换到英文',
      toggleToChinese: 'Switch to Chinese',
    },

    hero: {
      welcome: 'Welcome to my portfolio',
      name: 'YUNMO',
      title: '产品经理 · 独立开发者',
      description:
        '以产品视角洞察需求，用开发能力实现落地的独立创作者。深耕互联网产品设计与自主研发，高效完成从 0 到 1 的产品全流程搭建。',
      ctaProjects: '查看作品',
      ctaContact: '联系我',
      scrollLabel: '滚动到下一部分',
      scrollText: 'Scroll',
      avatarAlt: '{name} 的头像',
    },

    about: {
      label: 'About Me',
      heading: '关于我',
      bio1: '兼具完整产品闭环思维与独立开发实战能力，熟悉需求分析、产品规划、原型设计、功能开发全流程。',
      bio2: '擅长平衡体验、商业逻辑与技术实现，专注 AI 产品、效率工具类自研项目，拒绝空想，让每一个想法都能切实落地。',
      focus: '当前关注：大模型应用 · Agent 智能体 · 全链路落地 · 轻量化开发 · SaaS 产品',
      skills: {
        frontend: '前端',
        backend: '后端',
        product: '产品工具',
      },
    },

    projects: {
      label: 'Selected Work',
      heading: '项目展示',
      description: '聚焦 AI 产品、Agent 智能体与效率工具类自研项目。',
      emptyTitle: '作品整理中',
      emptyDescription:
        '首批自研项目正在打磨中，敬请期待。欢迎通过下方联系方式与我交流 AI 产品与独立开发的想法。',
      emptyCta: '联系交流',
      linkLive: '在线预览',
      linkRepo: '源代码',
      screenshotAlt: '{title} 截图',
    },

    contact: {
      label: 'Get In Touch',
      heading: '联系方式',
      description: '对合作机会、技术交流或任何想法感兴趣？欢迎通过以下方式联系我。',
      orDirect: '或直接通过以下方式联系',
    },

    form: {
      nameLabel: '称呼',
      namePlaceholder: '你叫什么',
      emailLabel: '邮箱（选填）',
      emailPlaceholder: '方便回复（可留空）',
      subjectLabel: '主题',
      subjectPlaceholder: '合作 / 交流 / 其他',
      messageLabel: '内容',
      messagePlaceholder: '想说什么都可以...',
      helper: '提交后将打开你本地邮件客户端，内容已预填好，确认无误直接发送即可。',
      submit: '发送',
      errorName: '请填写你的称呼',
      errorSubject: '请填写主题',
      errorMessage: '内容至少 10 个字符',
      errorEmail: '邮箱格式不正确',
      mailFromWithEmail: '来自：{name} <{email}>',
      mailFromName: '来自：{name}',
      required: '必填',
    },

    footer: {
      rights: '保留所有权利',
      builtWith: '由以下技术构建',
      visitors: '总访问',
      loading: '加载中',
    },

    guestbook: {
      label: 'Guestbook',
      heading: '留言板',
      description: '欢迎留下你的想法、建议或打个招呼。评论基于 GitHub，登录即可参与。',
      loading: '评论加载中...',
      setupTitle: '留言板待配置',
      setupIntro: '本站使用 Giscus 作为评论系统。管理员可按以下步骤启用：',
      setupStep1: '在 GitHub 创建或复用一个公开仓库',
      setupStep2: '在仓库 Settings → General → Features 启用 Discussions',
      setupStep3: '安装 Giscus GitHub App：https://github.com/apps/giscus',
      setupStep4: '访问 https://giscus.app/zh-CN 获取 4 个 data-* 值',
      setupStep5: '将变量填入 .env 并重新部署',
    },
  },
  en: {
    brand: 'Portfolio',

    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      guestbook: 'Guestbook',
      toggleMenu: 'Toggle menu',
      toggleToLight: 'Switch to light mode',
      toggleToDark: 'Switch to dark mode',
      toggleToEnglish: 'Switch to English',
      toggleToChinese: '切换到中文',
    },

    hero: {
      welcome: 'Welcome to my portfolio',
      name: 'YUNMO',
      title: 'Product Manager · Indie Developer',
      description:
        'An independent creator who uncovers needs with product thinking and ships them with real engineering. Focused on end-to-end product design and self-developed products from 0 to 1.',
      ctaProjects: 'View Work',
      ctaContact: 'Get in Touch',
      scrollLabel: 'Scroll to next section',
      scrollText: 'Scroll',
      avatarAlt: 'Avatar of {name}',
    },

    about: {
      label: 'About Me',
      heading: 'About Me',
      bio1: 'I combine a full product-loop mindset with hands-on indie engineering — from requirement analysis and product planning to prototyping and development.',
      bio2: 'I balance user experience, business logic, and technical feasibility. Focused on AI products and productivity tools — turning ideas into shippable software, not slide decks.',
      focus: 'Currently exploring: LLM applications · AI Agents · end-to-end delivery · lightweight dev · SaaS',
      skills: {
        frontend: 'Frontend',
        backend: 'Backend',
        product: 'Product',
      },
    },

    projects: {
      label: 'Selected Work',
      heading: 'Projects',
      description: 'Focusing on AI products, intelligent agents, and productivity tools.',
      emptyTitle: 'Work in progress',
      emptyDescription:
        'My first batch of indie projects is being polished — stay tuned. Feel free to reach out if you want to chat about AI products or indie development.',
      emptyCta: 'Get in touch',
      linkLive: 'Live preview',
      linkRepo: 'Source',
      screenshotAlt: 'Screenshot of {title}',
    },

    contact: {
      label: 'Get In Touch',
      heading: 'Contact',
      description:
        'Open to collaborations, technical discussions, or any interesting ideas — feel free to reach out.',
      orDirect: 'Or reach me directly via',
    },

    form: {
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email (optional)',
      emailPlaceholder: 'So I can reply (optional)',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Collaboration / Question / Other',
      messageLabel: 'Message',
      messagePlaceholder: 'Anything you want to say...',
      helper: 'Submitting opens your local mail client with the content prefilled — just review and send.',
      submit: 'Send',
      errorName: 'Please enter your name',
      errorSubject: 'Please enter a subject',
      errorMessage: 'Message must be at least 10 characters',
      errorEmail: 'Invalid email format',
      mailFromWithEmail: 'From: {name} <{email}>',
      mailFromName: 'From: {name}',
      required: 'required',
    },

    footer: {
      rights: 'All rights reserved',
      builtWith: 'Built with',
      visitors: 'Visits',
      loading: 'loading',
    },

    guestbook: {
      label: 'Guestbook',
      heading: 'Guestbook',
      description:
        'Leave a thought, a suggestion, or just say hi. Comments are powered by GitHub — sign in to join.',
      loading: 'Loading comments...',
      setupTitle: 'Guestbook pending setup',
      setupIntro:
        'This site uses Giscus for comments. Admin can enable it with these steps:',
      setupStep1: 'Create or reuse a public GitHub repository',
      setupStep2:
        'Enable Discussions in Settings → General → Features',
      setupStep3: 'Install the Giscus GitHub App at https://github.com/apps/giscus',
      setupStep4: 'Visit https://giscus.app to get 4 data-* values',
      setupStep5: 'Put the variables into .env and redeploy',
    },
  },
}

export type Messages = MessagesShape
