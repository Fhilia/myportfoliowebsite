export type Lang = 'en' | 'cn';

export const translations = {
  en: {
    nav: { home: 'Home', projects: 'Projects', contacts: 'Contacts', resume: 'Resume' },
    hero: {
      //   (no-break space) keeps each phrase together: lines can only wrap between "Computer"/"Engineering", "Undergraduate"/"Student at" and "Tong"/"University."
      greeting: "Hello I'm Fhilia Wijaya. \nElectrical and Computer Engineering \nUndergraduate Student at \nShanghai Jiao Tong University.",
      focusingOn: "Focusing on",
      words: ['Circuits', 'Embedded Systems', 'Design', 'Problem Solving'],
      scroll: 'Scroll',
      origin: 'Originally from Indonesia.'
    },
    about: {
      title: 'About Me',
      profile: 'Profile',
      heading: 'I build technical projects and communicate ideas through design.',
      desc: 'I enjoy building technical systems and presenting ideas in a way that is clear, structured, and easy to understand.',
      engTitle: 'Engineering',
      engDesc: 'Circuit theory, digital logic using Verilog, and programming in C++, MATLAB, and Python.',
      designTitle: 'Design & Communication',
      designDesc: 'Website design, presentations, and visual content for academic and organizational work.',
      viewProjects: 'View Projects'
    },
    projects: {
      title: 'Featured Projects',
      featured: 'Featured',
      projects: 'Projects',
      caseStudies: 'Case Studies',
      p1Title: 'Automated Solar Tracking System',
      p1Desc: 'Built an automated solar tracking system using LDR sensors and servo control to dynamically align the panel with the strongest light source, improving energy capture compared to a fixed-position setup.',
      p2Title: 'Adiparagata — Mobile App Design & Development',
      p2Desc: 'Designed and implemented a mobile application using Figma and Flutter, focusing on structured user flow and interface clarity.',
      p3Title: 'Garmin Running App Dashboard',
      p3Desc: 'A personal dashboard that turns your own Garmin data (runs, HRV, sleep, resting heart rate, body battery) into one page: today\'s readiness, a weekly plan, training load and a race-time estimate. It runs on your own computer with Python\'s standard library only.',
      viewMore: 'View More'
    },
    contact: {
      title: "Let's Get in Touch",
      subtitle: "Have a project in mind or just want to say hi?",
      email: 'Email',
      whatsapp: 'Whatsapp',
      wechat: 'We Chat',
      github: 'GitHub',
      location: 'Shanghai Jiao Tong University, China',
      copied: 'Copied!',
      clickToCopy: 'Click to copy',
      backToHome: 'Back to Home',
      connection: 'Connection'
    },
    projectsPage: {
      title: 'Projects',
      back: 'Back to Home',
      engineering: 'Engineering',
      design: 'Design & Communication',
      designShort: 'Design',
      viewDetails: 'View Details',
      githubFor: 'GitHub repository for',
      overview: 'Overview',
      whatIDid: 'What I Did',
      outcome: 'Outcome',
      tools: 'Tools & Skills',
      caseStudy: 'CASE STUDY',
      fullCaseStudy: 'Full Case Study',
      fullCaseStudyDesc: 'Detailed documentation of the project process and results.',
      viewCaseStudy: 'View Case Study',
      download: 'Download PDF',
      close: 'Close',
      prev: 'Previous page',
      next: 'Next page',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      fit: 'Fit to width',
      loading: 'Loading case study…',
      loadError: 'The preview could not be loaded.',
      year: 'Year',
      tags: 'Tools'
    },
    ui: { theme: 'Toggle theme', language: 'Switch language', skills: 'Skills & tools', view: 'View', top: 'Back to top', menu: 'Menu' },
    home: {
      outside: 'Outside of class',
      running: 'Running',
      runningCaption: 'I have run a half marathon.',
      hiking: 'Hiking',
      hikingCaption: 'Hiking and nature.',
      coding: 'Coding',
      codingCaption: 'LeetCode and vibe coding.',
      statement: "I like learning things I'm not good at yet.",
      downloadResume: 'Download Resume',
      addPhoto: 'Add photo here',
      addScreen: 'Add app screen here',
      addImage: 'Add image here',
      addScreenshot: 'Add dashboard screenshot here',
      addStoryScreen: 'Add screenshot here'
    },
    // "A little bit about me…" pinned scroll story (components/AboutStory.tsx). The three dots are added by the component.
    story: {
      title: 'A little bit about me',
      chapters: ['Running', 'Hiking and nature', 'Building things', 'Learning'],
      running: 'I love running.',
      runningSmall: "I've run a half marathon.",
      hiking: 'I love hiking and being in nature.',
      building: 'I like building things.',
      finale: "I like learning things I'm not good at yet.",
      km: 'KM',
      trail: 'Progress through the story'
    },
    projectPage: {
      role: 'My role',
      rolePlaceholder: 'Add your role for this project here.',
      learned: 'What I learned',
      learnedPlaceholder: 'Add a short reflection here.',
      next: 'Next project',
      pdf: 'Download full case study (PDF)',
      gallery: 'Gallery',
      captionPlaceholder: 'Add a caption here.',
      backToProjects: 'All projects',
      viewRepo: 'View on GitHub',
      openDemo: 'Open live demo',
      step: 'Step'
    },
    footer: 'All rights reserved.'
  },
  cn: {
    nav: { home: '首页', projects: '项目', contacts: '联系方式', resume: '简历' }, // CN: review
    hero: {
      greeting: "你好，我是 Fhilia Wijaya。\n上海交通大学\n电子与计算机工程专业本科生。",
      focusingOn: "专注于",
      words: ['电路', '嵌入式系统', '设计', '问题解决'],
      scroll: '向下滚动',
      origin: '来自印度尼西亚。' // CN: review
    },
    about: {
      title: '关于我',
      profile: '个人简介',
      heading: '我构建技术项目并通过设计传达想法。',
      desc: '我喜欢构建技术系统，并以清晰、结构化且易于理解的方式展示想法。',
      engTitle: '工程技术',
      engDesc: '电路理论、基于 Verilog 的数字逻辑，以及 C++、MATLAB 和 Python 编程。',
      designTitle: '设计与沟通',
      designDesc: '用于学术和组织工作的网站设计、演示文稿和视觉内容。',
      viewProjects: '查看项目'
    },
    projects: {
      title: '精选项目',
      featured: '精选',
      projects: '项目',
      caseStudies: '案例研究',
      p1Title: '自动太阳能追踪系统',
      p1Desc: '使用 LDR 传感器、伺服电机和 Arduino 设计并实现了太阳能追踪系统，以优化面板方向。',
      p2Title: 'Adiparagata — 移动应用设计与开发',
      p2Desc: '使用 Figma 和 Flutter 设计并开发了一款移动应用，专注于结构化的用户流程和界面清晰度。',
      p3Title: 'Garmin 跑步应用数据看板', // CN: review
      p3Desc: '一个个人看板，把你自己的 Garmin 数据（跑步、HRV、睡眠、静息心率、身体电量）汇总成一个页面：今日状态、每周计划、训练负荷和比赛成绩预估。它在你自己的电脑上运行，只使用 Python 标准库。', // CN: review
      viewMore: '查看更多'
    },
    contact: {
      title: '保持联系',
      subtitle: '有一个项目想法，或者只是想打个招呼？',
      email: '电子邮件',
      whatsapp: 'Whatsapp',
      wechat: '微信',
      github: 'GitHub', // CN: review (brand name kept in Latin letters)
      location: '中国，上海交通大学',
      copied: '已复制！',
      clickToCopy: '点击复制',
      backToHome: '返回首页',
      connection: '建立联系'
    },
    projectsPage: {
      title: '项目',
      back: '返回首页',
      engineering: '工程技术',
      design: '设计与沟通',
      designShort: '设计与沟通',
      viewDetails: '查看详情',
      githubFor: 'GitHub 代码仓库：', // CN: review
      overview: '项目概览',
      whatIDid: '我的工作',
      outcome: '项目成果',
      tools: '工具与技能',
      caseStudy: '案例研究',
      fullCaseStudy: '完整案例研究',
      fullCaseStudyDesc: '项目过程和结果的详细文档。',
      viewCaseStudy: '查看案例研究',
      download: '下载 PDF',
      close: '关闭',
      prev: '上一页',
      next: '下一页',
      zoomIn: '放大',
      zoomOut: '缩小',
      fit: '适应宽度',
      loading: '正在加载案例研究…',
      loadError: '无法加载预览。',
      year: '年份',
      tags: '工具'
    },
    ui: { theme: '切换主题', language: '切换语言', skills: '技能与工具', view: '查看', top: '回到顶部', menu: '菜单' }, // CN: review (menu)
    // CN: review all strings in home + projectPage
    home: {
      outside: '课余时间',
      running: '跑步',
      runningCaption: '我跑过半程马拉松。',
      hiking: '徒步',
      hikingCaption: '徒步与自然。',
      coding: '编程',
      codingCaption: 'LeetCode 与 vibe coding。',
      statement: '我喜欢学习自己还不擅长的事情。',
      downloadResume: '下载简历',
      addPhoto: '在此添加照片',
      addScreen: '在此添加应用截图',
      addImage: '在此添加图片',
      addScreenshot: '在此添加看板截图', // CN: review
      addStoryScreen: '在此添加截图' // CN: review
    },
    // CN: review all strings in story (written by Claude, not yet checked by a native speaker)
    story: {
      title: '关于我的一点点', // CN: review
      chapters: ['跑步', '徒步与自然', '动手创造', '持续学习'], // CN: review
      running: '我热爱跑步。', // CN: review
      runningSmall: '我跑过半程马拉松。', // CN: review
      hiking: '我热爱徒步，也喜欢亲近大自然。', // CN: review
      building: '我喜欢动手做东西。', // CN: review
      finale: '我喜欢学习自己还不擅长的事情。', // CN: review
      km: '公里', // CN: review
      trail: '故事进度' // CN: review
    },
    projectPage: {
      role: '我的角色',
      rolePlaceholder: '请在此添加你在该项目中的角色。',
      learned: '我的收获',
      learnedPlaceholder: '请在此添加简短的反思。',
      next: '下一个项目',
      pdf: '下载完整案例研究（PDF）',
      gallery: '图集',
      captionPlaceholder: '请在此添加图片说明。',
      backToProjects: '所有项目',
      viewRepo: '在 GitHub 上查看', // CN: review
      openDemo: '打开在线演示', // CN: review
      step: '步骤'
    },
    footer: '版权所有。'
  }
};

export type T = typeof translations.en;
