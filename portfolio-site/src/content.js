// Replace biography, projects, metrics, and contact details here when the
// final design resume and case-study material are ready.
export const portfolioContent = {
  identity: {
    name: "李留豪",
    romanizedName: "LI LIUHAO",
    roles: ["视觉设计", "AI 设计", "品牌设计"],
    roleLine: "VISUAL DESIGN / AI ART / BRAND SYSTEM",
    email: "2920177737@qq.com",
    emailHref:
      "mailto:2920177737@qq.com?subject=Portfolio%20Collaboration",
  },
  navigation: [
    { label: "关于", shortLabel: "ABOUT", href: "#about" },
    { label: "项目", shortLabel: "WORK", href: "#work" },
    { label: "优势", shortLabel: "CAPABILITIES", href: "#capabilities" },
    { label: "联系", shortLabel: "CONTACT", href: "#contact" },
  ],
  hero: {
    eyebrow: "INDEPENDENT CREATIVE PORTFOLIO · 2026",
    title: "塑造视觉，也塑造感知",
    titleLines: ["塑造视觉，", "也塑造感知。"],
    cta: { label: "查看精选项目", href: "#work" },
    statement:
      "在视觉、品牌与智能生成的交界处，构建具有秩序、情绪与未来感的表达。",
  },
  about: {
    intro: "你好，我是 {name}",
    portrait: {
      image: "/assets/profile-portrait-2.webp",
      alt: "李留豪的黑白个人肖像",
    },
    headline: "以视觉建立秩序，\n用智能拓展想象。",
    paragraphs: [
      "我关注视觉表达与智能生成的融合，尝试在技术、美学与叙事之间找到清晰而有力量的平衡。",
      "从品牌系统到数字视觉实验，我希望每一次创作都不只是被看见，也能够被记住、被理解。",
    ],
    availability: "BASED IN CHINA · OPEN FOR CREATIVE COLLABORATIONS",
  },
  metrics: [
    { value: "03", label: "核心设计方向" },
    { value: "AI+", label: "跨媒介创作" },
    { value: "∞", label: "持续探索" },
  ],
  projects: [
    {
      index: "01",
      title: "AETHER",
      chineseTitle: "人工智能品牌系统",
      category: "品牌策略 / 视觉系统 / AI 生成",
      image: "/assets/project-aether.png",
      displayImage: "/assets/project-aether.webp",
      alt: "AETHER 概念项目的未来主义球体与建筑空间",
    },
    {
      index: "02",
      title: "VOID",
      chineseTitle: "数字时装视觉实验",
      category: "概念视觉 / AI 艺术 / 动态影像",
      image: "/assets/project-void.png",
      displayImage: "/assets/project-void.webp",
      alt: "VOID 数字时装概念项目的黑色未来主义人物",
    },
    {
      index: "03",
      title: "NOVA",
      chineseTitle: "科技产品发布战役",
      category: "视觉策划 / KV 设计 / 品牌传播",
      image: "/assets/project-nova.png",
      displayImage: "/assets/project-nova.webp",
      alt: "NOVA 科技产品概念项目的黑色巨型装置",
    },
  ],
  capabilities: [
    {
      index: "01",
      title: "品牌系统设计",
      englishTitle: "BRAND SYSTEM",
      description: "从品牌定位、视觉识别到系统化应用，建立统一且可延展的品牌语言。",
      image: "/assets/project-aether.webp",
      imagePosition: "50% 48%",
    },
    {
      index: "02",
      title: "AI 视觉与创作",
      englishTitle: "AI CREATION",
      description: "将生成式工具融入概念、图像与工作流，拓展创意表达的边界。",
      image: "/assets/project-void.webp",
      imagePosition: "50% 36%",
    },
    {
      index: "03",
      title: "数字时装与艺术",
      englishTitle: "DIGITAL ART",
      description: "以实验性的材质、造型与空间，构建克制而鲜明的视觉叙事。",
      image: "/assets/project-nova.webp",
      imagePosition: "50% 52%",
    },
    {
      index: "04",
      title: "视觉内容与动效",
      englishTitle: "MOTION & CONTENT",
      description: "连接关键视觉、动态节奏与传播场景，让内容拥有连续的记忆点。",
      image: "/assets/hero-background.webp",
      imagePosition: "58% 52%",
    },
  ],
  contact: {
    heading: "联系",
    title: "CONTACT",
    statement: "如果你有一个想法，或正在寻找合作伙伴，欢迎联系我。",
    cta: {
      label: "发送邮件",
    },
    details: {
      emailLabel: "EMAIL",
      status: "AVAILABLE FOR SELECTED COLLABORATIONS",
    },
  },
};
