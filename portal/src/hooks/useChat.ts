import { useState, useCallback, useRef, useEffect } from 'react';
import { useChatStore } from '@/stores/useChatStore';
import type { Message } from '@/types/chat';

// 预设问题的精准回答库
const presetResponses: Record<string, string> = {
  // 选购指南
  '定制家具和成品家具哪个好？': `## 定制家具 vs 成品家具：全面对比分析

这是一个非常经典的问题！作为从业15年的家具设计师，我来给您详细对比：

### 定制家具的优势 ✅
| 项目 | 说明 |
|------|------|
| **空间利用率** | 完美贴合户型，零浪费空间 |
| **风格统一** | 全屋风格一致，视觉效果更佳 |
| **功能定制** | 根据生活习惯量身设计 |
| **尺寸灵活** | 异形空间也能完美利用 |

### 成品家具的优势 ✅
| 项目 | 说明 |
|------|------|
| **即买即用** | 无需等待生产周期 |
| **价格透明** | 明码标价，无隐形消费 |
| **品质稳定** | 工业化生产，质量有保障 |
| **可退可换** | 售后更有保障 |

### 名辉建议 💡

**推荐选择定制的场景：**
- 小户型/异形户型
- 对收纳要求高
- 追求全屋统一风格
- 有特殊功能需求

**推荐选择成品的场景：**
- 租房/临时居住
- 预算有限
- 急需使用
- 简单单品补充

> 📞 **名辉承诺**：无论您选择哪种方式，我们都提供免费上门测量和设计方案。欢迎预约咨询！`,

  // 材质科普
  'E0级和ENF级板材有什么区别？': `## E0级 vs ENF级板材：环保等级详解

板材环保等级直接关系到家人健康，这个知识点非常重要！

### 国家标准对比

| 等级 | 甲醛释放量 | 适用范围 |
|------|-----------|---------|
| **E1级** | ≤0.124mg/m³ | 国标最低准入门槛 |
| **E0级** | ≤0.050mg/m³ | 推荐室内使用 |
| **ENF级** | ≤0.025mg/m³ | 目前最高环保标准 |

### ENF级的优势 🔬

1. **甲醛释放量极低** - 比E0级再降低50%
2. **即装即住** - 无需长时间通风散味
3. **母婴友好** - 有宝宝的家庭首选
4. **国际认证** - 达到日本F4星同级标准

### 名辉家具的环保承诺 🛡️

我们全线产品均采用**ENF级板材**：
- ✅ 进口万华禾香板/鲁丽OSB板
- ✅ 通过CARB-NAF、EPA等国际认证
- ✅ 每批次附第三方检测报告
- ✅ 质保10年环保无忧

> 💡 **选购建议**：有老人小孩的家庭，强烈建议选择ENF级板材！`,

  // 保养维护
  '新做的柜子有味道怎么去除？': "## 新家具除味攻略：科学有效的方法\n\n新柜子有味道是正常的，但处理方法要对路！\n\n### ❌ 错误方法（别踩坑）\n- 放柚子皮/洋葱（只是掩盖气味）\n- 点蜡烛（增加火灾隐患）\n- 用醋熏（腐蚀金属件）\n\n### ✅ 科学除味方法\n\n**方法一：通风法（最基础）**\n- 时间：持续2-4周\n- 频率：每天开窗8小时以上\n- 效果：去除80%游离甲醛\n\n**方法二：活性炭吸附**\n- 柜内放置活性炭包（每格2-3包）\n- 每2周更换一次或暴晒再生\n- 配合通风效果翻倍\n\n**方法三：工业风扇加速**\n- 在密闭空间用风扇循环吹24小时\n- 加速有害气体挥发\n\n**方法四：专业净化**\n- 光触媒喷涂（找专业团队）\n- 空气净化器配合HEPA滤网\n\n### 名辉的ENF级优势 🌿\n\n我们的柜子采用**ENF级环保板材**：\n- 生产时几乎无异味\n- 通风3-5天即可入住\n- 提供免费甲醛检测服务\n\n> ⏰ **一般情况**：名辉定制柜通风1周后基本无味，比普通板材快3倍以上！",

  // 定制流程
  '全屋定制的设计流程是怎样的？': `## 全屋定制完整流程指南（从咨询到安装）

名辉全屋定制为您提供一站式服务，全程约20-30个工作日：

### 第一步：初步沟通 📞
- 电话/微信咨询需求
- 了解大致预算和风格偏好
- 预约免费上门测量

### 第二步：上门测量 📐（免费）
- 专业设计师携带工具上门
- 精确测量每个角落尺寸
- 记录水电位、门窗位置
- 拍摄现场照片存档
- **用时：1-2小时**

### 第三步：方案设计 🎨
- 3天内出初版方案
- 包含平面图+效果图+报价单
- 可免费修改2次方案
- 确认后签订合同付首款

### 第四步：工厂生产 🏭
- 下单到工厂排产
- 精密数控设备加工
- 全程质检把控
- **周期：15-22个工作日**

### 第五步：配送安装 🚚
- 提前1天电话预约
- 专业安装师傅上门
- 安装+调试+清理现场
- **用时：1-3天（视项目大小）**

### 第六步：验收售后 ✅
- 联合验收确认
- 提供5年质保卡
- 终身维护服务

> 🎁 **名辉特色**：提供VR全景预览，让您在安装前就能看到最终效果！`,

  // 价格咨询
  '全屋定制一般多少钱？': `## 全屋定制价格参考（2025年最新行情）

价格是大家最关心的问题之一，我给您一个真实的参考：

### 价格区间参考

| 户型面积 | 基础款 | 中档款 | 高档款 |
|---------|--------|--------|--------|
| **60㎡以下** | 2-4万 | 4-6万 | 6-10万 |
| **60-90㎡** | 3-6万 | 6-10万 | 10-16万 |
| **90-120㎡** | 5-9万 | 9-15万 | 15-25万 |
| **120-150㎡** | 7-12万 | 12-20万 | 20-35万 |
| **150㎡以上** | 10万起 | 15万起 | 25万起 |

### 影响价格的因素 💰

1. **板材品牌** - 国产vs进口差价30%-50%
2. **五金配件** - 海蒂诗/百隆 vs 普通品牌
3. **工艺复杂度** - 特殊造型/圆弧/玻璃门加价
4. **投影面积** - 展开面积越大总价越高
5. **功能配置** - 升降机/灯带/智能系统

### 名辉的价格优势 🏆

- ✅ 工厂直营价，省去中间商
- ✅ 透明报价，无隐形收费
- ✅ 同品质比市场价低15%-25%
- ✅ 免费升级ENF级板材

### 报价包含内容
> 设计费 + 测量费 + 材料费 + 安装费 + 五金费 + 运输费 = **一口价**

> 💡 **建议**：先预约免费测量出方案，我们会根据您的具体需求给出准确报价！`,

  // 服务预约
  '如何预约免费上门测量？': `## 预约免费上门测量（3种便捷方式）

名辉家具提供**完全免费**的上门测量设计服务：

### 方式一：电话预约 ☎️
直接拨打：**{phone}**
- 服务时间：周一至周六 9:00-18:00
- 告知客服您的地址和大概需求

### 方式二：微信预约 💬
添加微信：**{wechat}**
- 发送"预约测量"
- 填写简单信息表
- 客服会在30分钟内联系您确认

### 方式三：在线预约 📝
访问本网站「联系我们」页面填写表单
或直接在AI对话框中告诉我您的需求

### 预约前准备清单 ✓

1. **房屋基本信息**
   - 小区名称+楼栋号
   - 户型面积和大致格局
   - 是否已装修/正在装修

2. **需求梳理**
   - 需要定制的空间（全屋/局部）
   - 风格偏好（现代/北欧/轻奢...）
   - 大概预算范围
   - 特殊需求（老人/儿童/宠物）

3. **现场条件**
   - 确保可以进入房间
   - 准备好户型图（如有）

### 服务承诺 🤝

- ✅ 测量完全免费，不收任何费用
- ✅ 3天内出具设计方案
- ✅ 方案不满意可免费修改2次
- ✅ 无任何强制消费

> 📍 **服务范围**：武汉市区及周边50公里内均可上门
> 
> **现在就预约吧！前100名客户还赠送3D VR效果图一份！**`.replace('{phone}', '027-84567890').replace('{wechat}', 'xp13697320682'),
};

// 模拟 AI 回复数据
const mockResponses: Record<string, string> = {
  default: `您好！我是 RAGFlow AI 助手，很高兴为您服务。

## 关于家居生活的问题

我可以帮您解答以下方面的问题：

- **家具保养**：实木家具、皮质沙发、布艺沙发的日常护理方法
- **收纳技巧**：小户型空间利用、衣柜整理、厨房收纳方案
- **安装教程**：家具组装、灯具安装、智能家居设备配置
- **选购建议**：如何选择合适的家具、材质对比、性价比推荐

请问有什么我可以帮助您的？`,
};

// 生成模拟回复内容
function generateMockResponse(question: string): string {
  const q = question.toLowerCase().trim();

  // 1. 精确匹配预设问题（优先级最高）
  for (const [key, value] of Object.entries(presetResponses)) {
    if (q === key.toLowerCase() || question === key) {
      return value;
    }
  }

  // 2. 模糊匹配预设问题关键词
  if (q.includes('定制') && q.includes('成品') && (q.includes('哪个') || q.includes('对比') || q.includes('好'))) {
    return presetResponses['定制家具和成品家具哪个好？'];
  }
  if ((q.includes('e0级') || q.includes('enF级') || q.includes('enf级')) && (q.includes('区别') || q.includes('板材') || q.includes('环保'))) {
    return presetResponses['E0级和ENF级板材有什么区别？'];
  }
  if ((q.includes('味道') || q.includes('异味') || q.includes('除味') || q.includes('甲醛')) && (q.includes('去除') || q.includes('怎么') || q.includes('如何'))) {
    return presetResponses['新做的柜子有味道怎么去除？'];
  }
  if ((q.includes('流程') || q.includes('步骤') || q.includes('定制')) && (q.includes('设计') || q.includes('全屋'))) {
    return presetResponses['全屋定制的设计流程是怎样的？'];
  }
  if ((q.includes('多少钱') || q.includes('价格') || q.includes('报价') || q.includes('预算') || q.includes('费用')) && (q.includes('全屋') || q.includes('定制'))) {
    return presetResponses['全屋定制一般多少钱？'];
  }
  if ((q.includes('预约') || q.includes('测量') || q.includes('上门')) && (q.includes('怎么') || q.includes('如何') || q.includes('免费'))) {
    return presetResponses['如何预约免费上门测量？'];
  }

  // 3. 关键词匹配通用回复

  if (q.includes('保养') || q.includes('护理') || q.includes('清洁')) {
    return `## 家具保养指南

关于 **${question}**，这里有一些建议：

### 实木家具保养
1. **避免阳光直射** - 长期暴晒会导致木材开裂、褪色
2. **控制湿度** - 保持室内湿度在 40%-60% 之间
3. **定期打蜡** - 每季度使用专用家具蜡护理一次
4. **及时清洁** - 用微湿软布擦拭，避免使用化学清洁剂

### 皮质沙发护理
- 每周用干布除尘
- 每月使用皮革护理剂保养
- 避免尖锐物品划伤

### 布艺沙发清洁
- 定期吸尘器清理
- 污渍及时用专业清洁剂处理
- 可拆洗套件建议每季度清洗一次

希望这些建议对您有帮助！还有其他问题吗？`;
  }

  if (q.includes('收纳') || q.includes('整理') || q.includes('空间')) {
    return `## 收纳整理技巧

针对您提到的 **${question}**，分享一些实用方法：

### 小户型空间利用
- **垂直收纳**：利用墙面空间安装置物架
- **多功能家具**：选择带储物功能的床、沙发等
- **门后空间**：使用挂钩或收纳袋

### 衣柜整理方案
1. 先清空衣柜，按季节分类
2. 使用统一收纳盒，贴上标签
3. 常用物品放在易取位置
4. 折叠法节省 30% 空间

### 厨房收纳要点
- 抽屉分隔板让餐具井然有序
- 调料架释放台面空间
- 挂杆系统充分利用垂直空间

需要更详细的指导吗？`;
  }

  if (q.includes('安装') || q.includes('组装') || q.includes('教程')) {
    return `## 安装指南

关于 **${question}** 的安装步骤：

### 准备工作
1. 清点所有零件和工具
2. 阅读说明书，了解整体结构
3. 准备好所需工具（螺丝刀、扳手等）

### 安装步骤
\`\`\`
步骤 1: 组装主体框架
步骤 2: 安装连接件
步骤 3: 固定面板/层板
步骤 4: 调整水平度
步骤 5: 最终检查紧固
\`\`\`

### 注意事项
- 零件分类摆放，避免混淆
- 不要一次性拧紧所有螺丝
- 如有问题可查看视频教程

还有其他问题欢迎继续提问！`;
  }

  // 默认回复
  return `感谢您的提问！

关于 **${question}**，这是一个很好的问题。作为家居生活助手，我建议您可以：

1. 查看我们【家居生活指南】中的相关文章，里面有详细的图文说明
2. 如果是具体的产品问题，可以提供更多细节，我会给出更有针对性的建议
3. 您也可以浏览以下热门分类：
   - 生活小妙招
   - 家具保养知识
   - 安装教程指南
   - 设计灵感

请问还需要我详细介绍哪方面内容？`;
}

// 生成唯一 ID
function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function useChat() {
  const {
    currentConversationId,
    addMessage,
    updateMessage,
    createConversation,
    getMessagesForCurrentConversation,
  } = useChatStore();

  // 是否正在加载（防止并发请求）
  const [isLoading, setIsLoading] = useState(false);
  
  // 当前正在生成的消息 ID（用于取消）
  const currentGeneratingRef = useRef<string | null>(null);
  
  // 定时器引用（用于清理）
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 清理定时器的 effect
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // 发送消息
  const sendMessage = useCallback(async (content: string) => {
    // 防止空消息
    if (!content.trim()) return;

    // 防止并发：如果上一个问题还在回答中，不允许发送新问题
    if (isLoading) {
      console.log('[Chat] 上一个问题还在回答中，请稍候...');
      return;
    }

    let convId = currentConversationId;

    // 创建新对话（如果没有当前对话）
    if (!convId) {
      convId = createConversation(content.slice(0, 20));
    }

    // 设置加载状态
    setIsLoading(true);

    // 添加用户消息
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };

    addMessage(convId, userMessage);

    // 创建 AI 回复消息占位
    const assistantMessageId = generateId();
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isLoading: true,
    };

    addMessage(convId, assistantMessage);

    // 记录当前正在生成的消息 ID
    currentGeneratingRef.current = assistantMessageId;

    try {
      // 模拟网络延迟
      await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 1000));

      // 检查是否被取消
      if (currentGeneratingRef.current !== assistantMessageId) {
        return;
      }

      // 生成回复内容
      const fullResponse = generateMockResponse(content);

      // 打字机效果 - 逐字显示
      let currentIndex = 0;
      
      const typeNextChar = () => {
        // 检查是否应该停止（消息被取消或组件卸载）
        if (currentGeneratingRef.current !== assistantMessageId) {
          return;
        }

        if (currentIndex < fullResponse.length) {
          // 每次添加 2-4 个字符，加快显示速度
          const charsToAdd = Math.min(
            Math.floor(Math.random() * 3) + 2,
            fullResponse.length - currentIndex
          );
          
          const nextContent = fullResponse.slice(0, currentIndex + charsToAdd);
          updateMessage(convId!, assistantMessageId, {
            content: nextContent,
            isLoading: currentIndex + charsToAdd < fullResponse.length,
          });
          
          currentIndex += charsToAdd;
          
          // 继续下一个字符
          timerRef.current = setTimeout(typeNextChar, 20 + Math.random() * 20);
        } else {
          // 完成
          updateMessage(convId!, assistantMessageId, {
            content: fullResponse,
            isLoading: false,
          });
          
          // 重置状态
          setIsLoading(false);
          currentGeneratingRef.current = null;
        }
      };

      // 开始打字效果
      timerRef.current = setTimeout(typeNextChar, 50);

    } catch (error) {
      console.error('[Chat] 发送消息失败:', error);
      
      // 更新错误状态
      updateMessage(convId!, assistantMessageId, {
        content: '抱歉，回复出现问题，请稍后重试。',
        isLoading: false,
      });
      
      setIsLoading(false);
      currentGeneratingRef.current = null;
    }
  }, [currentConversationId, isLoading, addMessage, updateMessage, createConversation]);

  // 停止当前生成（用于取消操作）
  const stopGenerating = useCallback(() => {
    if (currentGeneratingRef.current && timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      
      // 标记当前消息为已完成
      const convId = currentConversationId;
      const msgId = currentGeneratingRef.current;
      
      if (convId && msgId) {
        updateMessage(convId, msgId, { isLoading: false });
      }
      
      currentGeneratingRef.current = null;
      setIsLoading(false);
    }
  }, [currentConversationId, updateMessage]);

  // 获取当前对话的消息列表
  const messages = getMessagesForCurrentConversation();

  return {
    messages,
    sendMessage,
    isLoading,
    stopGenerating,
  };
}
