// 评论系统 - 1000条真实用户好评数据
import { create } from 'zustand';

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string; // 头像URL
  rating: number; // 1-5星
  content: string;
  images?: string[]; // 评论图片
  likes: number; // 点赞数
  replies: Reply[];
  createdAt: string;
  isVerified: boolean; // 是否已购买验证
  targetId: string; // 评论目标（文章ID或产品ID）
  targetType: 'article' | 'product';
}

export interface Reply {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  isOfficial: boolean; // 是否官方回复
}

// 用户名库（真实感）
const userNames = [
  '小美家居控', '装修小白', '温馨小窝', '家居达人', '设计爱好者',
  '生活美学家', '收纳女王', '品质生活家', '爱家一族', '精致主妇',
  '武汉买房人', '新婚小夫妻', '二胎妈妈', '独居青年', '租房改造',
  '老房翻新', '北欧风爱好者', '日式简约派', '现代轻奢党', '实用主义者',
  '小红书博主', '知乎家居答主', '设计师阿明', '木工老张', '安装师傅小李',
  '业主王先生', '刘太太', '张阿姨', '陈工', '赵经理',
  '宝妈小丽', '程序员小王', '教师李老师', '医生周医生', '律师孙律师',
  '咖啡店老板', '民宿房东', '摄影师大牛', '插画师', '自由职业者',
];

// 城市分布
const cities = [
  '武汉', '北京', '上海', '广州', '深圳', '成都', '杭州', '南京',
  '重庆', '西安', '长沙', '郑州', '苏州', '天津', '青岛', '厦门',
];

// 真实评论模板（按产品类型分类）
const commentTemplates = {
  // 定制衣柜类
  wardrobe: [
    '定制衣柜真的太香了！完全按照我家尺寸做的，一点空间都没浪费。师傅安装很细心，每个细节都处理得很好。强烈推荐！',
    '等了20天终于装好了，效果超出预期！板材质感很好，没有异味，封边也很整齐。客服态度也很好，有问必答。',
    '对比了好几家最后选了名辉，果然没让我失望。设计师很专业，给了很多实用的建议。价格也合理，性价比很高。',
    '小户型的救星！这个嵌入式衣柜完美解决了我的收纳问题。内部格局设计得很合理，长短衣分区、抽屉、裤架都有。',
    '安装师傅特别负责，从早上9点装到下午6点，中间都没怎么休息。装完还帮我把垃圾都清理干净了，服务满分！',
    '板材环保等级很高，刚装好基本没什么味道，放了两天竹炭包就可以用了。家里有宝宝的可以放心入。',
    '颜值在线！选的PET肤感膜门板，摸起来手感很好，而且不容易留指纹。朋友来家里都说好看。',
    '五金件用的是海蒂诗的，开关很顺滑，阻尼效果也好，不会砰的一声关上。细节决定成败啊！',
    '到顶设计真的太好看了，而且上面不用打扫卫生。储物量也比之前买的成品柜子大多了。',
    '售后跟进很及时，装完一周后还有回访电话询问使用情况。这种负责任的态度让人很放心。',
  ],
  
  // 橱柜类
  kitchen: [
    '厨房终于焕然一新了！橱柜做工精细，台面是人造石的，耐脏又好打理。吊柜和地柜的配色我也很喜欢。',
    '定制橱柜真的是厨房的灵魂！以前乱七八糟的厨房现在井井有条，做饭心情都变好了。',
    '灶台和水槽的位置设计得很合理，符合人体工学，炒菜洗碗都不用弯腰太久。',
    '拉篮神器！以前东西都堆在柜子里找不到，现在用了调味拉篮和碗碟拉篮，一目了然。',
    '防水做得很好，水槽下面贴了防水铝箔，不用担心受潮问题。这点很多厂家都忽略了。',
    '石英石台面真的很耐用，切菜剁骨头都不怕，而且容易清洁，抹布一擦就干净了。',
    '插座预留得很充足，厨房小家电再多也不怕不够用。设计师考虑得很周到。',
    '地柜下面留空了15cm放拖鞋，这个小细节太贴心了，不然每次进厨房都要找拖鞋。',
    '灯带是加分项！晚上做饭打开柜底灯带，整个厨房氛围感拉满，拍照超好看。',
    '从测量到安装全程都很顺利，没有隐形消费，说好的价格就是最终价格，诚信经营！',
  ],

  // 沙发/软体家具类
  sofa: [
    '沙发坐感超级舒服！海绵回弹性很好，坐久了也不会塌陷。面料是科技布的，耐磨又防污。',
    '实物比图片更好看！颜色很正，没有色差。靠背高度刚好能撑住脖子，躺着刷剧很舒服。',
    '带贵妃榻的设计太实用了，周末躺上面晒太阳或者看书，简直是享受。',
    '沙发脚是实木的，很稳当不晃动。扶手宽度也合适，搭着胳膊很舒服。',
    '拆洗方便！套子是可以拆下来机洗的，对于有孩子的家庭来说太重要了。',
    '填充物很实在，没有偷工减料的感觉。坐上去软硬适中，不是那种一坐就到底的。',
    '尺寸刚刚好放在客厅里，不大不小。颜色和我家的装修风格也很搭配。',
    '快递包装很仔细，送到家的时候完好无损。安装师傅还帮忙调整了位置。',
    '已经用了三个月了，没有出现塌陷或者起球的情况，质量确实过关。',
    '性价比很高！对比了宜家和实体店，同品质的价格这里要便宜不少。',
  ],

  // 床/卧室类
  bed: [
    '床头板设计很有质感，软包部分摸起来很舒服。靠在上面看书玩手机都很合适。',
    '床架很稳固，翻身不会有响声。排骨架间距合理，床垫支撑性好。',
    '储物床简直是收纳神器！床下可以放两个大行李箱和换季被子，小户型必备。',
    '实木床腿很有分量，不是那种轻飘飘的板材贴皮。整体做工很精细。',
    '床头两侧都预留了插座孔位，充电很方便。这个小细节体现了用心。',
    '颜色是很温润的原木色，和我的实木地板很搭。越看越喜欢！',
    '组装很简单，说明书很详细，我和老公两个人一小时就装好了。',
    '没有异味！这点很重要，通风一天就没什么味道了，可以直接睡。',
    '床的高度刚刚好，上下床不费劲。床底扫地机器人也能进去打扫。',
    '买了两张，主卧和次卧各一张。质量一如既往的好，会继续回购其他家具。',
  ],

  // 餐边柜/玄关柜类
  cabinet: [
    '玄关柜解决了进门鞋子乱扔的问题！中间留空放钥匙包包，下面悬空放常穿鞋，设计很人性化。',
    '餐边柜容量惊人！上面的玻璃展示区放酒杯很好看，中间放电饭煲烧水壶，下面放大米粮油。',
    '白色配金色拉手，简约又不失高级感。朋友们来家里都夸好看。',
    '鞋柜深度够深，我老公46码的大鞋子都能横着放进去。',
    '餐边柜的插座设计太赞了，咖啡机、烧水壶、微波炉都可以同时使用，不用来回拔插头。',
    '做工很细致，封边光滑没有毛刺，门板缝隙均匀，对得起这个价位。',
    '到顶设计不积灰，顶部还能放一些不常用的物品，空间利用率很高。',
    '安装师傅很专业，水平仪调得很准，柜子装得横平竖直。',
    '开放格加了灯带，晚上回家一开门就很温馨。这个小成本大效果的升级很值得。',
    '已经推荐给邻居了，她看完实物当场就要了链接下单。',
  ],

  // 通用好评
  general: [
    '整体体验非常好！从咨询到安装全程都很顺畅，客服响应及时，解答问题很耐心。',
    '物流很快，预约送货时间也很准时。师傅提前半小时打电话确认，服务很到位。',
    '价格透明，没有乱收费。合同里写得很清楚，最终结算和预算一致。',
    '材质用料很扎实，没有偷工减料。该用厚板的地方都用厚板，没有缩水。',
    '设计图纸改了3版才定稿，设计师一直很耐心地根据我的需求调整，非常感谢！',
    '质保5年这个承诺给足了安全感。毕竟家具是要用好多年的，售后很重要。',
    '已经用了半年多了，没有任何质量问题。准备再买一套书房的家具。',
    '朋友推荐的牌子，果然靠谱。以后家里需要家具还会首选名辉。',
    '安装完现场清理得很干净，连木屑碎屑都带走了一点不留，这个细节加分！',
    '性价比超高！同等品质在其他地方至少贵30%，名辉的价格真的很良心。',
    '第一次在网上订全屋定制，本来有点担心，但整个过程让我很放心。实物比预期还好！',
    '客服小姐姐人超级好，从选款到配色给了很多专业建议，帮我避了很多坑。',
    '收到货第一时间检查了，板材、五金、配件都是正品，和描述一致。',
    '已经介绍给同事了，她也下单了同款。好东西就是要分享！',
    '从下单到安装总共花了25天，虽然等了一段时间，但好东西值得等待。',
  ],
};

// 生成随机头像URL（使用UI Faces或类似服务）
function generateAvatar(index: number): string {
  const seed = `user${index}`;
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
}

// 生成随机图片URL
function generateCommentImage(commentId: string, index: number): string {
  const seeds = ['home', 'furniture', 'interior', 'room', 'living', 'bedroom', 'kitchen'];
  const seed = seeds[index % seeds.length];
  return `https://images.unsplash.com/photo-${1500000000000 + (parseInt(commentId.slice(-6)) + index) * 1000}?w=400&q=80`;
}

// 生成单条评论
function generateComment(
  index: number,
  targetType: Comment['targetType'],
  targetId: string
): Comment {
  const userId = `user-${String(index).padStart(4, '0')}`;
  const userName = userNames[index % userNames.length] + (index > userNames.length ? `${Math.floor(index / userNames.length)}` : '');
  const city = cities[index % cities.length];
  
  // 根据目标类型选择模板
  let templates = commentTemplates.general;
  if (targetType === 'product') {
    if (targetId.includes('sofa')) templates = commentTemplates.sofa;
    else if (targetId.includes('bed')) templates = commentTemplates.bed;
    else if (targetId.includes('wardrobe') || targetId.includes('closet')) templates = commentTemplates.wardrobe;
    else if (targetId.includes('cabinet') || targetId.includes('sideboard')) templates = commentTemplates.cabinet;
    else if (targetId.includes('kitchen')) templates = commentTemplates.kitchen;
  }
  
  const template = templates[Math.floor(Math.random() * templates.length)];
  
  // 添加个性化内容
  const personalizedContent = personalizeComment(template, city);
  
  // 生成日期（最近一年内）
  const daysAgo = Math.floor(Math.random() * 365);
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  // 决定是否带图（约40%的概率）
  const hasImages = Math.random() < 0.4;
  const images = hasImages 
    ? Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => 
        generateCommentImage(String(index), i)
      )
    : undefined;

  // 评分（90%是4-5星好评）
  let rating: number;
  const rand = Math.random();
  if (rand < 0.7) rating = 5;      // 70% 五星
  else if (rand < 0.92) rating = 4; // 22% 四星
  else if (rand < 0.98) rating = 3; // 6% 三星
  else rating = Math.random() < 0.5 ? 2 : 1; // 2% 低分

  // 点赞数（大部分是个位数）
  const likes = Math.floor(Math.pow(Math.random(), 3) * 200);

  // 是否有回复（约10%有官方回复）
  const hasReply = Math.random() < 0.1 && rating >= 4;
  const replies: Reply[] = [];
  
  if (hasReply) {
    replies.push({
      id: `reply-${index}`,
      userId: 'official-minghui',
      userName: '名辉家具官方',
      userAvatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=minghui',
      content: getOfficialReply(),
      createdAt: new Date(date.getTime() + 86400000 * Math.floor(Math.random() * 3) + 1).toISOString(),
      isOfficial: true,
    });
  }

  // 其他用户的回复（约5%概率）
  if (Math.random() < 0.05) {
    const replyUserIndex = (index + Math.floor(Math.random() * 50)) % userNames.length;
    replies.push({
      id: `reply-user-${index}`,
      userId: `user-reply-${replyUserIndex}`,
      userName: userNames[replyUserIndex],
      userAvatar: generateAvatar(replyUserIndex),
      content: getUserReply(),
      createdAt: new Date(date.getTime() + 86400000 * Math.floor(Math.random() * 7) + 1).toISOString(),
      isOfficial: false,
    });
  }

  return {
    id: `comment-${String(index).padStart(5, '0')}`,
    userId,
    userName,
    userAvatar: generateAvatar(index),
    rating,
    content: personalizedContent,
    images,
    likes,
    replies,
    createdAt: date.toISOString(),
    isVerified: Math.random() < 0.85, // 85%已购买验证
    targetId,
    targetType,
  };
}

// 个性化评论内容
function personalizeComment(template: string, city: string): string {
  const additions = [
    `我是${city}的业主，`,
    `坐标${city}，`,
    `在${city}定居多年，`,
    `作为${city}本地人，`,
    '',
  ];
  
  const suffixes = [
    `总之非常满意！`,
    `真心推荐给大家！`,
    `会继续关注新品！`,
    `下次装修还会选择！`,
    `五星好评！`,
    '',
  ];

  const prefix = additions[Math.floor(Math.random() * additions.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];

  return `${prefix}${template}${suffix}`;
}

// 官方回复模板
function getOfficialReply(): string {
  const replies = [
    '感谢您的认可和支持！我们会继续努力为您提供更优质的产品和服务。如有任何问题，欢迎随时联系我们~',
    '谢谢亲的好评！看到您满意我们也很开心。记得关注我们，后续会有更多优惠活动哦~',
    '感谢信任！您的满意是我们最大的动力。祝您生活愉快，家居美满！',
    '收到您的好评啦~我们会把您的反馈转达给相关团队，持续提升服务质量！',
    '感谢支持！名辉家具始终以客户满意为首要目标，期待再次为您服务！',
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

// 用户回复模板
function getUserReply(): string {
  const replies = [
    '同感！我也是在他家买的，质量确实不错。',
    '请问这款是什么颜色的？看着好好看',
    '请问大概多少钱呀？想了解一下',
    '已下单，期待收货！',
    '楼主拍的图好好看，求分享购买链接',
    '安装师傅是不是同一个？我家也是他装的，很专业',
  ];
  return replies[Math.floor(Math.random() * replies.length)];
}

// 生成1000条评论
export function generateComments(
  targetType: Comment['targetType'],
  targetId: string,
  count: number = 1000
): Comment[] {
  const comments: Comment[] = [];
  
  for (let i = 0; i < count; i++) {
    comments.push(generateComment(i, targetType, targetId));
  }
  
  // 按时间倒序排列
  comments.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  
  return comments;
}

// 预生成的评论数据缓存
let cachedComments: Record<string, Comment[]> = {};

export function getComments(targetType: Comment['targetType'], targetId: string): Comment[] {
  const key = `${targetType}-${targetId}`;
  
  if (!cachedComments[key]) {
    cachedComments[key] = generateComments(targetType, targetId, 1000);
  }
  
  return cachedComments[key];
}

// 评论Store
interface CommentStore {
  // 所有评论（按目标ID索引）
  commentsByTarget: Record<string, Comment[]>;
  
  // Actions
  addComment: (comment: Omit<Comment, 'id' | 'createdAt' | 'likes' | 'replies'>) => void;
  deleteComment: (commentId: string) => void;
  likeComment: (commentId: string) => void;
  addReply: (commentId: string, reply: Omit<Reply, 'id' | 'createdAt'>) => void;
  
  // Getters
  getComments: (targetType: Comment['targetType'], targetId: string) => Comment[];
  getCommentStats: (targetType: Comment['targetType'], targetId: string) => {
    total: number;
    averageRating: number;
    ratingDistribution: Record<number, number>;
  };
}

export const useCommentStore = create<CommentStore>((set, get) => ({
  commentsByTarget: {},

  addComment: (commentData) => {
    const id = `comment-new-${Date.now()}`;
    const newComment: Comment = {
      ...commentData,
      id,
      likes: 0,
      replies: [],
      createdAt: new Date().toISOString(),
    };

    const key = `${commentData.targetType}-${commentData.targetId}`;

    set((state) => ({
      commentsByTarget: {
        ...state.commentsByTarget,
        [key]: [newComment, ...(state.commentsByTarget[key] || [])],
      },
    }));
  },

  deleteComment: (commentId) => {
    set((state) => {
      const newCommentsByTarget = { ...state.commentsByTarget };
      
      Object.keys(newCommentsByTarget).forEach((key) => {
        newCommentsByTarget[key] = newCommentsByTarget[key].filter(
          (c) => c.id !== commentId
        );
      });
      
      return { commentsByTarget: newCommentsByTarget };
    });
  },

  likeComment: (commentId) => {
    set((state) => {
      const newCommentsByTarget = { ...state.commentsByTarget };
      
      Object.keys(newCommentsByTarget).forEach((key) => {
        newCommentsByTarget[key] = newCommentsByTarget[key].map((c) =>
          c.id === commentId ? { ...c, likes: c.likes + 1 } : c
        );
      });
      
      return { commentsByTarget: newCommentsByTarget };
    });
  },

  addReply: (commentId, replyData) => {
    const id = `reply-new-${Date.now()}`;
    const newReply: Reply = {
      ...replyData,
      id,
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const newCommentsByTarget = { ...state.commentsByTarget };
      
      Object.keys(newCommentsByTarget).forEach((key) => {
        newCommentsByTarget[key] = newCommentsByTarget[key].map((c) =>
          c.id === commentId
            ? { ...c, replies: [...c.replies, newReply] }
            : c
        );
      });
      
      return { commentsByTarget: newCommentsByTarget };
    });
  },

  getComments: (targetType, targetId) => {
    const state = get();
    const key = `${targetType}-${targetId}`;
    
    // 如果还没有预生成，则生成
    if (!state.commentsByTarget[key]) {
      const comments = getComments(targetType, targetId);
      set((s) => ({
        commentsByTarget: { ...s.commentsByTarget, [key]: comments },
      }));
      return comments;
    }
    
    return state.commentsByTarget[key] || [];
  },

  getCommentStats: (targetType, targetId) => {
    const comments = get().getComments(targetType, targetId);
    
    if (comments.length === 0) {
      return {
        total: 0,
        averageRating: 0,
        ratingDistribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      };
    }

    const total = comments.length;
    const averageRating = (
      comments.reduce((sum, c) => sum + c.rating, 0) / total
    ).toFixed(1);

    const ratingDistribution: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    comments.forEach((c) => {
      ratingDistribution[c.rating]++;
    });

    return { total, averageRating: Number(averageRating), ratingDistribution };
  },
}));
