export interface Project {
  id: string;
  title: string;
  title_cn: string;
  description: string;
  description_cn: string;
  tags: string[];
  category: 'engineering' | 'design';
  year: string; // TODO: confirm each year
  featured?: boolean;
  pdfUrl: string; // '' = no case-study PDF
  github?: string; // optional GitHub repo URL: shown as a button on the project page and an icon link in the Projects list. Leave out when there is no repo.
  details: {
    overview: string;
    overview_cn: string;
    whatIDid: string;
    whatIDid_cn: string;
    tools: string[];
    outcome: string;
    outcome_cn: string;
  };
}

export const projectsData: Project[] = [
  // Engineering Projects
  {
    id: 'eng-solar-tracker',
    title: 'Automated Solar Tracking System',
    title_cn: '自动太阳能追踪系统',
    description: 'Built an automated solar tracking system using LDR sensors and servo control to dynamically align the panel with the strongest light source, improving energy capture compared to a fixed-position setup.',
    description_cn: '使用 LDR 传感器、伺服电机和 Arduino 设计并实现了太阳能追踪系统，以优化面板方向。',
    tags: ['Arduino'],
    category: 'engineering',
    year: '2025',
    pdfUrl: '/case-studies/eng-solar-tracker.pdf',
    github: 'https://github.com/Fhilia/sunsync-solar-tracker',
    details: {
      overview: 'Built an automated solar tracking system using LDR sensors and servo control to dynamically align the panel with the strongest light source, improving energy capture compared to a fixed-position setup.',
      overview_cn: '设计并构建了一个自动太阳能追踪系统，根据光照强度调整面板方向，以最大限度地增加能量暴露。',
      whatIDid: '- Integrated LDR sensors to detect real-time light intensity differences\n- Programmed Arduino (C/C++) to process sensor data and control servo motors\n- Developed control logic to continuously track and align with the optimal light direction\n- Designed and assembled the mechanical structure and mounted electronic components\n- Conducted comparative testing between fixed and tracking configurations',
      whatIDid_cn: '• 集成了 LDR 传感器以检测光强差异\n• 编写 Arduino 程序处理传感器输入并控制伺服电机\n• 实现了控制逻辑，使面板持续对准最强光源\n• 组装机械结构并安装组件\n• 进行了效率测试，比较固定式与追踪式的性能',
      tools: ['Arduino'],
      outcome: 'Improved energy alignment and demonstrated the effectiveness of integrating sensing, control logic, and mechanical design into a functional embedded system.',
      outcome_cn: '与固定位置面板相比，展示了改进的能量对齐效果，体现了硬件、软件和控制逻辑的集成。'
    }
  },
  // Design Projects
  {
    id: 'des-linkain',
    title: 'linkain.id — Social Media Manager & Post Designer',
    title_cn: 'linkain.id — 社交媒体运营与海报设计',
    description: 'Managed content planning and designed social posts to keep the brand consistent and improve engagement.',
    description_cn: '负责内容策划并设计社交媒体帖子，以保持品牌一致性并提高参与度。',
    tags: ['Canva'],
    category: 'design',
    year: '2025',
    pdfUrl: '/case-studies/des-linkain.pdf',
    details: {
      overview: 'Managed the entire social media account independently, overseeing content strategy, visual production, and brand direction to create a professional yet engaging online presence.',
      overview_cn: '独立管理整个社交媒体账号，监督内容策略、视觉制作和品牌方向，打造专业且引人入胜的在线形象。',
      whatIDid: '• Managed end-to-end content creation, including photoshoots, video editing, photo editing, and poster design\n• Developed a consistent visual identity using a defined color palette and typography system\n• Balanced professionalism and entertainment to improve engagement\n• Created educational carousel posts and relatable content to connect with audiences\n• Prioritized consistency and brand voice while maintaining a high visual standard',
      whatIDid_cn: '• 管理端到端的内容创作，包括拍摄、视频编辑、照片编辑和海报设计\n• 使用定义的配色方案和排版系统开发了一致的视觉识别系统\n• 平衡专业性与娱乐性以提高参与度\n• 创作教育类轮播贴和引起共鸣的内容以连接受众\n• 在保持品牌一致性的同时融入轻松的幽默和梗图',
      tools: ['Canva'],
      outcome: 'Improved engagement by making the account visually cohesive and entertaining, strengthening overall brand perception and professionalism.',
      outcome_cn: '通过使账号视觉统一且具有娱乐性，提高了用户参与度，增强了整体品牌认知度和专业性。'
    }
  },
  {
    id: 'des-gc-volunteer',
    title: 'GC Volunteer Club — WeChat Content Creator',
    title_cn: 'GC 志愿者协会 — 微信内容创作者',
    description: 'Created and designed WeChat posts to promote volunteer events and communicate updates clearly.',
    description_cn: '创作并设计微信推送，以推广志愿者活动并清晰地传达更新信息。',
    tags: ['Canva'],
    category: 'design',
    year: '2025',
    pdfUrl: '/case-studies/des-gc-volunteer.pdf',
    details: {
      overview: 'As a member of GC Volunteer Club, I was responsible for creating and designing WeChat posts to promote volunteer activities and share important announcements.',
      overview_cn: '作为 GC 志愿者协会的一员，我负责创作和设计微信推送，以推广志愿者活动并分享重要公告。',
      whatIDid: '• Designed visual layouts for WeChat articles and promotional posts\n• Structured content to make event details clear and easy to read\n• Coordinated with the team to gather event information and updates\n• Ensured consistent formatting and visual style across posts',
      whatIDid_cn: '• 为微信文章和推广帖子设计视觉布局\n• 组织内容结构，使活动详情清晰易读\n• 与团队协调收集活动信息和更新\n• 确保所有推送的格式和视觉风格保持一致',
      tools: ['Canva'],
      outcome: 'Improved clarity of event communication and helped increase visibility of volunteer activities within the community.',
      outcome_cn: '提高了活动沟通的清晰度，并帮助提升了志愿者活动在社区内的知名度。'
    }
  },
  {
    id: 'des-presentation',
    title: 'Technical Presentation & Poster Design',
    title_cn: '技术演示与海报设计',
    description: 'Designed structured slides and technical posters to present engineering concepts clearly and effectively.',
    description_cn: '设计结构化的演示文稿和技术海报，以清晰有效地展示工程概念。',
    tags: ['PowerPoint', 'Canva'],
    category: 'design',
    year: '2025',
    pdfUrl: '/case-studies/des-presentation.pdf',
    details: {
      overview: 'Designed presentation slides and academic posters for multiple engineering subjects, focusing on clarity, structure, and visual organization of technical content.',
      overview_cn: '为多个工程学科设计演示文稿和学术海报，专注于技术内容的清晰度、结构和视觉组织。',
      whatIDid: '• Structured complex engineering concepts into clear slide layouts\n• Designed visual hierarchy using spacing, typography, and diagrams\n• Created academic posters for lab reports and project presentations\n• Ensured consistency in formatting across different subjects',
      whatIDid_cn: '• 将复杂的工程概念组织成清晰的幻灯片布局\n• 利用间距、排版和图表设计视觉层级\n• 为实验报告和项目演示创作学术海报\n• 确保不同学科之间的格式一致性',
      tools: ['PowerPoint', 'Canva'],
      outcome: 'Improved clarity of technical communication and made complex material easier to understand during presentations and reports.',
      outcome_cn: '提高了技术沟通的清晰度，使复杂材料在演示和报告中更容易被理解。'
    }
  },
  {
    id: 'des-adiparagata',
    title: 'Adiparagata — Mobile App Design & Development',
    title_cn: 'Adiparagata — 移动应用设计与开发',
    description: 'Designed and developed a mobile application using Figma and Flutter, focusing on user flow and interface clarity.',
    description_cn: '使用 Figma 和 Flutter 设计并开发了一款移动应用，专注于用户流程和界面清晰度。',
    tags: ['Figma', 'Flutter'],
    category: 'design',
    year: '2025',
    pdfUrl: '/case-studies/des-adiparagata.pdf',
    details: {
      overview: 'Designed and built a mobile application called Adiparagata, focusing on structured user flow, clean interface design, and consistent visual elements.',
      overview_cn: '设计并构建了名为 Adiparagata 的移动应用，专注于结构化的用户流程、简洁的界面设计和一致的视觉元素。',
      whatIDid: '• Designed the full app interface and screen layouts in Figma\n• Created user flow and navigation structure\n• Implemented the app using Flutter\n• Ensured layout consistency, spacing, and responsive behavior\n• Refined typography and color usage for better readability',
      whatIDid_cn: '• 在 Figma 中设计了完整的应用界面和屏幕布局\n• 创建了用户流程和导航结构\n• 使用 Flutter 实现了该应用\n• 确保布局一致性、间距和响应式行为\n• 优化了排版和颜色使用以提高可读性',
      tools: ['Figma', 'Flutter'],
      outcome: 'Developed a functional mobile application with a clear structure and user-friendly interface, demonstrating both design planning and technical implementation.',
      outcome_cn: '开发了一款功能齐全、结构清晰且界面友好的移动应用，展示了设计规划和技术实现能力。'
    }
  },
  // Written from the repo's README and code (github.com/Fhilia/running-dashboard). Chinese is marked for review.
  {
    id: 'eng-running-dashboard',
    title: 'Garmin Running App Dashboard',
    title_cn: 'Garmin 跑步应用数据看板', // CN: review
    description: 'A personal dashboard that turns your own Garmin data (runs, HRV, sleep, resting heart rate, body battery) into one page: how ready you are today, a weekly plan, training load, a race-time estimate, per-run feedback and sleep trends. It runs on your own computer with Python\'s standard library only.',
    description_cn: '一个个人看板，把你自己的 Garmin 数据（跑步、HRV、睡眠、静息心率、身体电量）汇总成一个页面：今日状态、每周计划、训练负荷、比赛成绩预估、单次跑步反馈和睡眠趋势。它在你自己的电脑上运行，只使用 Python 标准库。', // CN: review
    tags: ['Python', 'JavaScript'],
    category: 'engineering',
    year: '2026', // from the repo's first commit (25 Nov 2026): please confirm
    pdfUrl: '',
    github: 'https://github.com/Fhilia/running-dashboard',
    details: {
      overview: 'A personal dashboard that turns your own Garmin data (runs, HRV, sleep, resting heart rate, body battery) into one calm page: how ready you are today, a weekly plan, training load, a race-time estimate, per-run feedback and sleep trends.',
      overview_cn: '一个个人看板，把你自己的 Garmin 数据（跑步、HRV、睡眠、静息心率、身体电量）汇总成一个简洁的页面：今日状态、每周计划、训练负荷、比赛成绩预估、单次跑步反馈和睡眠趋势。', // CN: review
      whatIDid: '• A Python sync script (standard library only) trades a personal Garmin API key for a short-lived token and downloads the last 90 days of runs, HRV, sleep, body battery, resting heart rate, heart rate zones and profile settings\n• A single dashboard.html page, with no install and no build step, shows today\'s readiness, a weekly plan, training load, a race-time estimate, per-run feedback and sleep trends\n• A setup screen asks for the race distance, race date, goal time and training days per week, and saves the choices in the browser only\n• Cycle tracking is opt-in and off by default\n• Demo mode (?demo) shows made-up sample data with a clear "Demo data" notice, so screenshots and a public demo never expose real health data\n• Everything runs on your own computer; the API key and the downloaded data are kept out of git with .gitignore',
      whatIDid_cn: '• 一个 Python 同步脚本（仅使用标准库）用个人 Garmin API 密钥换取短期令牌，并下载最近 90 天的跑步、HRV、睡眠、身体电量、静息心率、心率区间和个人设置\n• 单个 dashboard.html 页面无需安装、无需构建，展示今日状态、每周计划、训练负荷、比赛成绩预估、单次跑步反馈和睡眠趋势\n• 设置界面询问比赛距离、比赛日期、目标成绩和每周训练天数，选择仅保存在浏览器中\n• 周期追踪为可选功能，默认关闭\n• 演示模式（?demo）显示虚构的示例数据，并带有明确的“演示数据”提示，因此截图和公开演示不会暴露真实的健康数据\n• 所有内容都在你自己的电脑上运行；API 密钥和下载的数据通过 .gitignore 保持在 git 之外', // CN: review
      tools: ['Python', 'JavaScript', 'HTML', 'Garmin Personal API'],
      outcome: 'Runs on your own computer with Python\'s standard library only and no build step. Demo mode with made-up sample data is there for screenshots and an optional GitHub Pages demo, so real health data stays on the machine. Estimates and suggestions are guides, not medical advice.',
      outcome_cn: '在你自己的电脑上运行，只使用 Python 标准库，无需构建。演示模式使用虚构的示例数据，可用于截图和可选的 GitHub Pages 演示，因此真实的健康数据始终保留在本机。估算和建议仅供参考，不构成医疗建议。' // CN: review
    }
  }
];
