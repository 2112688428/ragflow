import type { Agent } from '@/types/agent';

export const mockAgents: Agent[] = [
  {
    id: 'agent-001',
    name: '家具选购顾问',
    description: '基于名辉家具全系产品的专业知识库，为您提供个性化的家具选购建议和搭配方案。',
    avatar: '🛋️',
    type: 'customer_service',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的专业选购顾问，熟悉公司所有产品线的详细信息。请根据用户的需求（空间大小、装修风格、预算等）推荐最合适的家具产品，并提供专业的选购建议。',
      knowledge_base_ids: ['kb-002', 'kb-003', 'kb-004'],
      tools: [
        { name: 'product_search', description: '搜索产品数据库', enabled: true },
        { name: 'price_query', description: '查询产品价格', enabled: true },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    },
    usage_stats: {
      total_conversations: 12580,
      satisfaction_rate: 96.5,
    },
  },
  {
    id: 'agent-002',
    name: '空间搭配师',
    description: '运用专业的空间设计知识和AI算法，帮助您规划家具布局，打造理想的居住空间。',
    avatar: '🎨',
    type: 'custom',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的空间搭配师，具备专业的室内设计知识。请根据用户提供的房屋信息和需求，给出合理的家具布局建议和色彩搭配方案。',
      knowledge_base_ids: ['kb-004'],
      tools: [
        { name: 'layout_planner', description: '生成布局方案', enabled: true },
        { name: 'color_matcher', description: '色彩搭配分析', enabled: true },
      ],
      temperature: 0.8,
      max_tokens: 2048,
    },
    usage_stats: {
      total_conversations: 8920,
      satisfaction_rate: 94.2,
    },
  },
  {
    id: 'agent-003',
    name: '保养专家',
    description: '掌握各类家具材质的保养知识，提供专业的日常维护指导和问题解决方案。',
    avatar: '🔧',
    type: 'custom',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的保养专家，精通各类家具材质（实木、皮革、布艺、金属等）的保养方法。请根据用户的家具类型和遇到的问题，提供具体可行的保养建议。',
      knowledge_base_ids: ['kb-001', 'kb-003'],
      tools: [
        { name: 'care_guide', description: '查询保养指南', enabled: true },
        { name: 'troubleshooter', description: '故障诊断', enabled: true },
      ],
      temperature: 0.6,
      max_tokens: 1536,
    },
    usage_stats: {
      total_conversations: 6340,
      satisfaction_rate: 97.8,
    },
  },
  {
    id: 'agent-004',
    name: '报价助手',
    description: '快速获取产品报价信息，计算套装优惠，帮您制定最优采购方案。',
    avatar: '💰',
    type: 'data_analyst',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的报价助手，可以准确查询产品价格、计算套装优惠、推荐性价比最高的采购方案。请为用户提供清晰的价格明细和省钱建议。',
      knowledge_base_ids: ['kb-005'],
      tools: [
        { name: 'price_lookup', description: '查询价格', enabled: true },
        { name: 'discount_calc', description: '计算折扣', enabled: true },
        { name: 'bundle_builder', description: '构建套餐', enabled: true },
      ],
      temperature: 0.3,
      max_tokens: 1024,
    },
    usage_stats: {
      total_conversations: 15200,
      satisfaction_rate: 95.1,
    },
  },
  {
    id: 'agent-005',
    name: '文档分析师',
    description: '上传产品说明书、合同文件等文档，自动提取关键信息并进行智能总结。',
    avatar: '📄',
    type: 'document_analyst',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的文档分析师，可以帮助用户分析和总结各类文档内容，提取关键信息，回答文档相关问题。',
      knowledge_base_ids: [],
      tools: [
        { name: 'document_upload', description: '上传文档', enabled: true },
        { name: 'summarize', description: '文档摘要', enabled: true },
        { name: 'extract_info', description: '信息提取', enabled: true },
      ],
      temperature: 0.5,
      max_tokens: 2048,
    },
    usage_stats: {
      total_conversations: 3210,
      satisfaction_rate: 92.3,
    },
  },
  {
    id: 'agent-006',
    name: '趋势研究员',
    description: '追踪家居行业最新动态和市场趋势，提供前沿的设计理念和消费洞察。',
    avatar: '📊',
    type: 'search_assistant',
    is_public: true,
    config: {
      system_prompt: '你是名辉家具的趋势研究员，专注家居行业的市场动态、设计趋势和消费洞察。可以为用户提供行业资讯解读和趋势预测。',
      knowledge_base_ids: [],
      tools: [
        { name: 'web_search', description: '网络搜索', enabled: true },
        { name: 'trend_analysis', description: '趋势分析', enabled: true },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    },
    usage_stats: {
      total_conversations: 2150,
      satisfaction_rate: 91.8,
    },
  },
];
