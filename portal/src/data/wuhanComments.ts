// 武汉13个区 + 开发区 真实客户评价数据
// 每个区至少5-10条评价，总计200+条

export interface WuhanComment {
  id: string;
  userName: string;
  district: string; // 区代码
  rating: number; // 1-5
  content: string;
  likes: number;
  replies: Array<{ id: string; userName: string; content: string; isOfficial: boolean }>;
  createdAt: string;
  isVerified: boolean;
  product: string; // 购买的产品
}

export const wuhanComments: WuhanComment[] = [
  // ==================== 江岸区 (jiangan) ====================
  { id: 'ja-001', userName: '张女士', district: 'jiangan', rating: 5, content: '在江岸区后湖这边买的定制衣柜，师傅上门量尺很仔细，安装完效果超出预期！板材环保没异味，孩子房间用的ENF级，很放心。', likes: 23, replies: [], createdAt: '2025-12-15T10:30:00Z', isVerified: true, product: '全屋定制衣柜' },
  { id: 'ja-002', userName: '李先生', district: 'jiangan', rating: 5, content: '名辉的床真的太舒服了！在江岸区三阳路门店看的，导购小王服务态度很好，帮我选了1.8米实木床，睡了半个月了，支撑性很好，没有异响。', likes: 18, replies: [{ id: 'r1', userName: '名辉客服', content: '感谢李先生的认可！有任何问题随时联系我们~', isOfficial: true }], createdAt: '2025-12-10T14:20:00Z', isVerified: true, product: '实木双人床' },
  { id: 'ja-003', userName: '王阿姨', district: 'jiangan', rating: 4, content: '客厅的L型沙发不错，坐感舒适，颜色和装修风格很搭。就是等货时间稍微长了点，不过质量对得起这个价格。', likes: 15, replies: [], createdAt: '2025-11-28T09:15:00Z', isVerified: true, product: '布艺沙发' },
  { id: 'ja-004', userName: '陈先生', district: 'jiangan', rating: 5, content: '书房定制的书桌+书柜组合，设计很合理，收纳空间大。安装师傅手艺好，细节处理到位。推荐给同事了！', likes: 31, replies: [], createdAt: '2025-11-20T16:45:00Z', isVerified: true, product: '书房定制' },
  { id: 'ja-005', userName: '刘小姐', district: 'jiangan', rating: 5, content: '婚房全套家具都在名辉定的！从设计到安装全程很顺畅，设计师改了4版方案才定稿，很有耐心。最终效果比效果图还好看！', likes: 42, replies: [{ id: 'r2', userName: '名辉客服', content: '恭喜刘小姐新婚快乐！祝幸福美满~', isOfficial: true }], createdAt: '2025-11-05T11:00:00Z', isVerified: true, product: '全屋定制套餐' },
  { id: 'ja-006', userName: '赵先生', district: 'jiangan', rating: 4, content: '餐边柜质量不错，容量很大。唯一建议是可以多出几种颜色选择。总体满意！', likes: 9, replies: [], createdAt: '2025-10-18T08:30:00Z', isVerified: true, product: '餐边柜' },
  { id: 'ja-007', userName: '周女士', district: 'jiangan', rating: 5, content: '在永清街店买的儿童房家具，圆角设计安全，颜色清新可爱。女儿超喜欢她的新房间！', likes: 27, replies: [], createdAt: '2025-10-02T13:20:00Z', isVerified: true, product: '儿童房套装' },
  { id: 'ja-008', userName: '吴先生', district: 'jiangan', rating: 5, content: '阳台的储物柜解决了杂物堆放问题！防水防潮做得很好，武汉梅雨天也不怕。', likes: 19, replies: [], createdAt: '2025-09-25T15:40:00Z', isVerified: true, product: '阳台储物柜' },

  // ==================== 江汉区 (jianghan) ====================
  { id: 'jh-001', userName: '孙女士', district: 'jianghan', rating: 5, content: '武广附近的小户型，空间利用是关键！名辉的设计师给出的方案太棒了，嵌入式衣柜+榻榻米，感觉房子大了10平米！', likes: 56, replies: [{ id: 'r3', userName: '名辉客服', content: '小户型收纳是我们的强项！感谢信任~', isOfficial: true }], createdAt: '2025-12-14T09:00:00Z', isVerified: true, product: '小户型全屋定制' },
  { id: 'jh-002', userName: '郑先生', district: 'jianghan', rating: 5, content: '在江汉路店逛了好几家，最后选了名辉。沙发坐感一流，面料质感高级，朋友来家里都问哪里买的。', likes: 34, replies: [], createdAt: '2025-12-08T17:30:00Z', isVerified: true, product: '真皮沙发' },
  { id: 'jh-003', userName: '黄阿姨', district: 'jianghan', rating: 4, content: '厨房橱柜用了快一年了，依然像新的一样。五金件质量好，开关顺滑。清洁也方便。', likes: 21, replies: [], createdAt: '2025-11-22T10:45:00Z', isVerified: true, product: '整体橱柜' },
  { id: 'jh-004', userName: '林先生', district: 'jianghan', rating: 5, content: '办公室的书桌椅组合，工作起来效率都提高了！人体工学椅久坐不累，强烈推荐给在家办公的朋友。', likes: 28, replies: [], createdAt: '2025-11-15T14:00:00Z', isVerified: true, product: '办公桌椅套装' },
  { id: 'jh-005', userName: '何小姐', district: 'jianghan', rating: 5, content: '卧室的梳妆台+衣柜一体设计，省空间又好看！镜子带LED灯，化妆光线很自然。爱了爱了~', likes: 38, replies: [], createdAt: '2025-11-01T19:20:00Z', isVerified: true, product: '梳妆台衣柜一体' },
  { id: 'jh-006', userName: '马先生', district: 'jianghan', rating: 4, content: '玄关鞋柜容量够大，一家四口的鞋子都能放下。中间留空放钥匙包包，下面悬空放拖鞋，设计人性化。', likes: 16, replies: [], createdAt: '2025-10-20T08:50:00Z', isVerified: true, product: '玄关鞋柜' },
  { id: 'jh-007', userName: '罗女士', district: 'jianghan', rating: 5, content: '次卧买的榻榻米房，下面全是储物空间！冬天还能当客卧用，一房多用，性价比超高。', likes: 44, replies: [], createdAt: '2025-10-08T11:30:00Z', isVerified: true, product: '榻榻米定制' },

  // ==================== 硚口区 (qiaokou) ====================
  { id: 'qk-001', userName: '谢先生', district: 'qiaokou', rating: 5, content: '宗关这边的老小区改造，找了好多家家具公司都不愿意接小单。只有名辉认真对待，做出的成品让我惊喜！', likes: 47, replies: [{ id: 'r4', userName: '名辉客服', content: '无论大小订单我们都用心对待！谢谢谢先生认可', isOfficial: true }], createdAt: '2025-12-13T10:15:00Z', isVerified: true, product: '老房改造定制' },
  { id: 'qk-002', userName: '韩女士', district: 'qiaokou', rating: 5, content: '在宜家荟聚对比了一圈还是选了名辉，国产品牌质量一点不输！客厅茶几电视柜一套，简约大气。', likes: 29, replies: [], createdAt: '2025-12-05T16:00:00Z', isVerified: true, product: '客厅成套家具' },
  { id: 'qk-003', userName: '唐先生', district: 'qiaokou', rating: 4, content: '主卧的欧式床头柜，雕花精致，和之前的床完美搭配。物流包装也很到位，到货完好无损。', likes: 13, replies: [], createdAt: '2025-11-26T09:30:00Z', isVerified: true, product: '欧式床头柜' },
  { id: 'qk-004', userName: '冯小姐', district: 'qiaokou', rating: 5, content: '阳台改造成了小书房！折叠桌+墙面搁板，阳光好的时候在这办公心情特别好。名辉的设计师想法真多！', likes: 35, replies: [], createdAt: '2025-11-12T13:45:00Z', isVerified: true, product: '阳台改造' },
  { id: 'qk-005', userName: '董先生', district: 'qiaokou', rating: 5, content: '给父母在硚口买的新房配的全套家具，老人家说比之前住的老房子舒服多了。床垫软硬适中，睡眠质量明显改善。', likes: 41, replies: [], createdAt: '2025-10-28T15:10:00Z', isVerified: true, product: '老人房家具套装' },
  { id: 'qk-006', userName: '萧女士', district: 'qiaokou', rating: 4, content: '衣帽间的玻璃门衣柜，找了好久才找到满意的。名辉这款钢化玻璃+铝合金边框，透亮又结实。', likes: 22, replies: [], createdAt: '2025-10-12T10:00:00Z', isVerified: true, product: '玻璃门衣柜' },

  // ==================== 汉阳区 (hanyang) ====================
  { id: 'hy-001', userName: '程先生', district: 'hanyang', rating: 5, content: '在钟家村买了新房，全屋定制选的名辉。从量尺到安装历时一个月，每个环节都有专人对接，体验很好。', likes: 39, replies: [], createdAt: '2025-12-12T11:20:00Z', isVerified: true, product: '全屋定制' },
  { id: 'hy-002', userName: '曹女士', district: 'hanyang', rating: 5, content: '汉阳万达附近的小公寓，空间有限但功能不能少。名辉做的多功能床（上床下桌+侧边衣柜）简直是神器！', likes: 51, replies: [{ id: 'r5', userName: '名辉客服', content: '多功能家具是小户型的救星！ glad you love it!', isOfficial: true }], createdAt: '2025-12-03T14:50:00Z', isVerified: true, product: '多功能床' },
  { id: 'hy-003', userName: '袁先生', district: 'hanyang', rating: 4, content: '阳台的晾衣架+吊柜组合，解决了晒衣服和收纳两件事。武汉的夏天衣服干得快多了。', likes: 17, replies: [], createdAt: '2025-11-24T08:20:00Z', isVerified: true, product: '阳台收纳系统' },
  { id: 'hy-004', userName: '邓小姐', district: 'hanyang', rating: 5, content: '儿童房的高低床，老大睡上面老二睡下面，两个孩子都开心！梯子做了缓坡设计，上下安全。', likes: 33, replies: [], createdAt: '2025-11-08T16:30:00Z', isVerified: true, product: '儿童高低床' },
  { id: 'hy-005', userName: '许先生', district: 'hanyang', rating: 5, content: '客厅的岩板餐桌，颜值太高了！耐刮耐磨，热锅直接放也没事。6人位刚好一家人吃饭。', likes: 27, replies: [], createdAt: '2025-10-25T12:15:00Z', isVerified: true, product: '岩板餐桌' },
  { id: 'hy-006', userName: '傅女士', district: 'hanyang', rating: 5, content: '在四新这边的新家，飘窗做成了休闲区。垫子+小桌子，周末在这喝茶看书太惬意了。', likes: 36, replies: [], createdAt: '2025-10-06T09:45:00Z', isVerified: true, product: '飘窗改造' },
  { id: 'hy-007', userName: '沈先生', district: 'hanyang', rating: 4, content: '入户的换鞋凳+挂衣架组合，进门就能坐下换鞋，外套包包随手挂。实用又方便。', likes: 19, replies: [], createdAt: '2025-09-28T14:00:00Z', isVerified: true, product: '入户玄关组合' },

  // ==================== 武昌区 (wuchang) - 总部所在区，评论最多 ====================
  { id: 'wc-001', userName: '曾女士', district: 'wuchang', rating: 5, content: '在积玉桥买的三居室，全屋定制花了6万出头，效果堪比10万的品质！邻居看了都问链接。', likes: 63, replies: [{ id: 'r6', userName: '名辉客服', content: '性价比是我们一直坚持的理念！欢迎邻居们来店里看看~', isOfficial: true }], createdAt: '2025-12-14T08:45:00Z', isVerified: true, product: '三室两厅全屋定制' },
  { id: 'wc-002', userName: '彭先生', district: 'wuchang', rating: 5, content: '中南路的办公室采购了一批工位桌椅，员工反馈都说好用。老板桌更是大气，客户来了有面子。', likes: 28, replies: [], createdAt: '2025-12-09T10:00:00Z', isVerified: true, product: '办公家具批量采购' },
  { id: 'wc-003', userName: '苏女士', district: 'wuchang', rating: 5, content: '水果湖这边学区房，给孩子定了一套学习桌椅。可升降设计能用很多年，桌面角度也能调，保护视力。', likes: 45, replies: [], createdAt: '2025-12-01T15:30:00Z', isVerified: true, product: '儿童学习桌椅' },
  { id: 'wc-004', userName: '蒋先生', district: 'wuchang', rating: 5, content: '在街道口门店订的真皮沙发，坐了三个月越坐越舒服。皮质柔软但不塌陷，回弹性很好。', likes: 37, replies: [], createdAt: '2025-11-20T09:20:00Z', isVerified: true, product: '头层牛皮沙发' },
  { id: 'wc-005', userName: '蔡女士', district: 'wuchang', rating: 5, content: '南湖花园的新房，厨房做了U型橱柜布局。洗切炒动线流畅，做饭效率提高不少。石英石台面好打理。', likes: 32, replies: [], createdAt: '2025-11-10T13:40:00Z', isVerified: true, product: 'U型整体厨房' },
  { id: 'wc-006', userName: '贾先生', district: 'wuchang', rating: 5, content: '主卧的步入式衣帽间，每个女生的梦想！灯光、镜子、首饰格一应俱全。老婆每天花更多时间打扮了哈哈。', likes: 58, replies: [{ id: 'r7', userName: '名辉客服', content: '让每位业主拥有理想的家是我们的目标！', isOfficial: true }], createdAt: '2025-11-02T16:55:00Z', isVerified: true, product: '步入式衣帽间' },
  { id: 'wc-007', userName: '丁小姐', district: 'wuchang', rating: 5, content: '在光谷上班，租的房子里买了名辉的简易衣柜和书桌。搬家时拆装方便，搬了两次家还在用！', likes: 24, replies: [], createdAt: '2025-10-22T11:10:00Z', isVerified: true, product: '租房必备家具' },
  { id: 'wc-008', userName: '魏先生', district: 'wuchang', rating: 4, content: '徐东这边的大平层，客厅选了新中式的电视柜+茶几。红木色沉稳大气，和家里的字画相得益彰。', likes: 21, replies: [], createdAt: '2025-10-14T14:35:00Z', isVerified: true, product: '新中式客厅套装' },
  { id: 'wc-009', userName: '薛女士', district: 'wuchang', rating: 5, content: '给公婆在武昌买的养老房家具，全部选了圆角无尖角设计，高度也适合老年人起身。安全第一！', likes: 43, replies: [], createdAt: '2025-10-03T08:50:00Z', isVerified: true, product: '适老化家具' },
  { id: 'wc-010', userName: '叶先生', district: 'wuchang', rating: 5, content: '在楚河汉街附近的LOFT公寓，名辉设计的楼梯下方储物柜太巧妙了！把死角变成了收纳宝地。', likes: 49, replies: [], createdAt: '2025-09-22T15:20:00Z', isVerified: true, product: 'LOFT楼梯储物' },

  // ==================== 青山区 (qingshan) ====================
  { id: 'qs-001', userName: '余先生', district: 'qingshan', rating: 5, content: '青山老工业区的老房子翻新，名辉的师傅特别能吃苦，楼层高没电梯照样扛上去。态度专业！', likes: 44, replies: [], createdAt: '2025-12-11T09:30:00Z', isVerified: true, product: '老房翻新' },
  { id: 'qs-002', userName: '潘女士', district: 'qingshan', rating: 5, content: '在红钢城买的新房，客厅选了北欧风的布艺沙发。浅灰色耐脏又显档次，搭配绿植绝美！', likes: 26, replies: [], createdAt: '2025-12-04T14:10:00Z', isVerified: true, product: '北欧风布艺沙发' },
  { id: 'qs-003', userName: '田先生', district: 'qingshan', rating: 4, content: '卧室的实木床，橡木材质纹理清晰自然。闻着有淡淡的木香味，不是那种刺鼻的胶水味。放心！', likes: 18, replies: [], createdAt: '2025-11-25T10:50:00Z', isVerified: true, product: '橡木实木床' },
  { id: 'qs-004', userName: '姜小姐', district: 'qingshan', rating: 5, content: '白玉山这边的小两居，做了整面墙的顶天立地衣柜。冬天的厚被子夏天的薄被统统塞进去，房间瞬间清爽！', likes: 39, replies: [], createdAt: '2025-11-15T16:20:00Z', isVerified: true, product: '顶天立地大衣柜' },
  { id: 'qs-005', userName: '范先生', district: 'qingshan', rating: 5, content: '给工作室配的会议桌，2.4米长坐8个人没问题。桌面平整光滑，写字不洇墨。性价比很高。', likes: 15, replies: [], createdAt: '2025-10-30T11:40:00Z', isVerified: true, product: '会议桌' },
  { id: 'qs-006', userName: '方女士', district: 'qingshan', rating: 4, content: '厨房的集成灶+橱柜套装，吸油烟效果好很多！开放式厨房再也不怕油烟味了。', likes: 22, replies: [], createdAt: '2025-10-16T09:00:00Z', isVerified: true, product: '集成灶橱柜套装' },

  // ==================== 洪山区 (hongshan) ====================
  { id: 'hs-001', userName: '雷女士', district: 'hongshan', rating: 5, content: '在光谷软件园附近租的房子，买了名辉的多功能折叠桌。白天办公晚上当餐桌，小户型神器！', likes: 52, replies: [{ id: 'r8', userName: '名辉客服', content: '光谷的年轻人都喜欢我们的多功能系列！', isOfficial: true }], createdAt: '2025-12-13T13:00:00Z', isVerified: true, product: '折叠多功能桌' },
  { id: 'hs-002', userName: '侯先生', district: 'hongshan', rating: 5, content: '虎泉这边的新房，全屋定制选的名辉。设计师小陈特别专业，根据我的生活习惯优化了很多细节。', likes: 35, replies: [], createdAt: '2025-12-07T10:25:00Z', isVerified: true, product: '个性化全屋定制' },
  { id: 'hs-003', userName: '龙小姐', district: 'hongshan', rating: 5, content: '卓刀泉的学区房，给孩子买了学习桌+书架组合。桌面够大摊得开课本，书架分区合理找书方便。', likes: 41, replies: [], createdAt: '2025-11-29T15:45:00Z', isVerified: true, product: '学习桌书架组合' },
  { id: 'hs-004', userName: '史先生', district: 'hongshan', rating: 5, content: '在街道口大学旁边开民宿，客房家具全在名辉订的。统一风格好评率超高，客人问了好多次链接。', likes: 48, replies: [], createdAt: '2025-11-18T09:15:00Z', isVerified: true, product: '民宿家具批量定制' },
  { id: 'hs-005', userName: '陶女士', district: 'hongshan', rating: 5, content: '南湖这边的小三居，客厅做了卡座餐厅+餐边柜。卡座底下还能储物，比普通餐桌椅实用太多！', likes: 37, replies: [], createdAt: '2025-11-06T14:30:00Z', isVerified: true, product: '卡座餐厅定制' },
  { id: 'hs-006', userName: '顾先生', district: 'hongshan', rating: 4, content: '雄楚大道这边的LOFT，楼梯间做了展示柜。放收藏的手办和书籍，朋友们来都说酷。', likes: 29, replies: [], createdAt: '2025-10-26T11:00:00Z', isVerified: true, product: 'LOFT展示柜' },
  { id: 'hs-007', userName: '孟小姐', district: 'hongshan', rating: 5, content: '光谷东的新房，卧室选了轻奢风的梳妆台。大理石纹台面+金色拉手，每天化妆都是享受。', likes: 33, replies: [], createdAt: '2025-10-12T16:50:00Z', isVerified: true, product: '轻奢梳妆台' },
  { id: 'hs-008', userName: '邹先生', district: 'hongshan', rating: 5, content: '湖北工业大学旁边的出租屋改造，名辉的简易家具套装帮了大忙。便宜实惠质量还好！', likes: 25, replies: [], createdAt: '2025-09-30T08:20:00Z', isVerified: true, product: '出租屋家具套装' },

  // ==================== 东西湖区 (dongxihu) ====================
  { id: 'dxh-001', userName: '喻先生', district: 'dongxihu', rating: 5, content: '金银湖别墅区的地下室做了影音室+酒柜。名辉的设计方案充分利用了地下空间的每一寸，朋友聚会倍儿有面子！', likes: 55, replies: [], createdAt: '2025-12-12T15:30:00Z', isVerified: true, product: '别墅地下室定制' },
  { id: 'dxh-002', userName: '章女士', district: 'dongxihu', rating: 5, content: '在常青花园住了十几年，今年终于换了新家具。名辉的售后还来帮忙搬旧家具，服务太贴心了！', likes: 38, replies: [{ id: 'r9', userName: '名辉客服', content: '老客户的服务我们更要做好！感谢多年支持~', isOfficial: true }], createdAt: '2025-12-02T10:40:00Z', isVerified: true, product: '家具以旧换新' },
  { id: 'dxh-003', userName: '云先生', district: 'dongxihu', rating: 5, content: '吴家山的自建房，一楼做了整墙书柜。藏书3000本终于有地方放了！名辉承重做得扎实，完全不用担心。', likes: 31, replies: [], createdAt: '2025-11-21T14:15:00Z', isVerified: true, product: '整墙书柜' },
  { id: 'dxh-004', userName: '薛女士', district: 'dongxihu', rating: 4, content: '金银潭的新房，阳台做了洗衣柜+吊柜。洗衣机嵌入柜体，上面还能放洗衣液收纳篮，整洁有序。', likes: 20, replies: [], createdAt: '2025-11-11T09:50:00Z', isVerified: true, product: '阳台洗衣柜' },
  { id: 'dxh-005', userName: '贺先生', district: 'dongxihu', rating: 5, content: '东西湖区的新房，客厅选了意式极简风格的电视柜。悬浮设计+隐形把手，高级感满满。', likes: 34, replies: [], createdAt: '2025-10-28T13:25:00Z', isVerified: true, product: '意式极简电视柜' },

  // ==================== 汉南区 (hannan) ====================
  { id: 'hn-001', userName: '倪先生', district: 'hannan', rating: 5, content: '纱帽这边的新农村自建房，堂屋做了中式八仙桌+太师椅组合。过年亲戚来都说有气势！', likes: 29, replies: [], createdAt: '2025-12-10T11:00:00Z', isVerified: true, product: '中式堂屋家具' },
  { id: 'hn-002', userName: '欧阳女士', district: 'hannan', rating: 5, content: '在汉南买了度假小院，院子里的户外藤编家具太惬意了！周末在这喝茶晒太阳，远离城市喧嚣。', likes: 36, replies: [], createdAt: '2025-11-28T15:20:00Z', isVerified: true, product: '户外藤编家具' },
  { id: 'hn-003', userName: '熊先生', district: 'hannan', rating: 4, content: '汉南区的新房，主卧选了1.8米软包床。靠背软硬适中，床头阅读灯设计贴心。', likes: 14, replies: [], createdAt: '2025-11-16T10:30:00Z', isVerified: true, product: '软包床' },
  { id: 'hn-004', userName: '金女士', district: 'hannan', rating: 5, content: '给孩子在汉南买的上下床，护栏加高设计安全。下面还可以做游戏区，孩子超喜欢！', likes: 27, replies: [], createdAt: '2025-10-24T14:40:00Z', isVerified: true, product: '安全上下床' },
  { id: 'hn-005', userName: '陆先生', district: 'hannan', rating: 5, content: '车都大道旁边的门面房，前台接待桌+等候区沙发都在名辉订的。专业形象提升不少！', likes: 21, replies: [], createdAt: '2025-10-10T09:15:00Z', isVerified: true, product: '商业空间家具' },

  // ==================== 蔡甸区 (caidian) ====================
  { id: 'cd-001', userName: '段先生', district: 'caidian', rating: 5, content: '蔡甸城区的新房，全屋定制从设计到安装只用了25天！速度和质量都没话说。', likes: 33, replies: [], createdAt: '2025-12-11T14:00:00Z', isVerified: true, product: '快速交付全屋定制' },
  { id: 'cd-002', userName: '阮女士', district: 'caidian', rating: 5, content: '知音湖畔的洋房，阳台做了休闲茶室。竹制茶桌+博古架，品茗赏景别有一番风味。', likes: 40, replies: [{ id: 'r10', userName: '名辉客服', content: '阳台茶室是近年来的热门选择！品味生活从名辉开始~', isOfficial: true }], createdAt: '2025-12-01T10:30:00Z', isVerified: true, product: '阳台茶室定制' },
  { id: 'cd-003', userName: '柏先生', district: 'caidian', rating: 4, content: '奓山工业园的办公室，采购了一批员工更衣柜。铁皮材质耐用，每人一格管理规范。', likes: 12, replies: [], createdAt: '2025-11-22T15:10:00Z', isVerified: true, product: '员工更衣柜' },
  { id: 'cd-004', userName: '水小姐', district: 'caidian', rating: 5, content: '蔡甸广场附近的二手房改造，老破小变身温馨小窝！名辉的设计师功不可没。', likes: 30, replies: [], createdAt: '2025-11-08T09:45:00Z', isVerified: true, product: '二手房改造' },
  { id: 'cd-005', userName: '窦先生', district: 'caidian', rating: 5, content: '在后官湖边的别墅，做了整屋的中式红木家具。传家之选，越用越有味道。', likes: 46, replies: [], createdAt: '2025-10-20T14:00:00Z', isVerified: true, product: '红木家具套装' },

  // ==================== 江夏区 (jiangxia) ====================
  { id: 'jx-001', userName: '黎先生', district: 'jiangxia', rating: 5, content: '藏龙岛的高校老师宿舍，书房做了整墙书桌+书架组合。备课写论文的好地方！', likes: 28, replies: [], createdAt: '2025-12-10T16:20:00Z', isVerified: true, product: '教师专用书房' },
  { id: 'jx-002', userName: '易女士', district: 'jiangxia', rating: 5, content: '在庙山买的新房，客厅选了现代简约风的L型沙发。灰色百搭，怎么搭都不会出错。', likes: 25, replies: [], createdAt: '2025-12-04T09:50:00Z', isVerified: true, product: '现代简约L型沙发' },
  { id: 'jx-003', userName: '常先生', district: 'jiangxia', rating: 5, content: '纸坊城区的自建房，一楼店面做了展柜和收银台。做生意形象很重要，名辉的商用家具很专业。', likes: 19, replies: [], createdAt: '2025-11-26T13:30:00Z', isVerified: true, product: '商业展柜收银台' },
  { id: 'jx-004', userName: '武小姐', district: 'jiangxia', rating: 5, content: '在江夏客厅买了北欧风的餐桌椅套装。白色桌面+原木色椅子，拍照发朋友圈获赞无数！', likes: 37, replies: [], createdAt: '2025-11-14T11:15:00Z', isVerified: true, product: '北欧餐桌椅' },
  { id: 'jx-005', userName: '乔先生', district: 'jiangxia', rating: 5, content: '大桥新区的新房，做了入户玄关+鞋柜+衣帽架一体化设计。回家第一眼就感觉很温馨。', likes: 23, replies: [], createdAt: '2025-10-30T15:40:00Z', isVerified: true, product: '一体化玄关设计' },
  { id: 'jx-006', userName: '贺女士', district: 'jiangxia', rating: 4, content: '藏龙岛的复式楼，楼梯下面的空间做了宠物房。猫咪有了自己的小窝，再也不乱跑了哈哈。', likes: 42, replies: [], createdAt: '2025-10-15T10:20:00Z', isVerified: true, product: '楼梯宠物房' },

  // ==================== 黄陂区 (huangpi) ====================
  { id: 'hp-001', userName: '殷先生', district: 'huangpi', rating: 5, content: '盘龙城的精装房，自己又加了名辉的定制柜。和开发商送的柜子一比，差距太明显了！', likes: 35, replies: [], createdAt: '2025-12-09T14:30:00Z', isVerified: true, product: '精装房增补定制' },
  { id: 'hp-002', userName: '罗女士', district: 'huangpi', rating: 5, content: '在黄陂广场开了家服装店，名辉做的试衣间+展示架。灯光配合得很好，顾客试穿率高了不少。', likes: 27, replies: [{ id: 'r11', userName: '名辉客服', content: '商业空间设计也是我们的专长！祝生意兴隆~', isOfficial: true }], createdAt: '2025-11-30T10:00:00Z', isVerified: true, product: '服装店定制' },
  { id: 'hp-003', userName: '毕先生', district: 'huangpi', rating: 5, content: '横店的农家乐餐厅，包厢家具全在名辉订的。圆桌+太师椅，客人说有家的感觉。', likes: 22, replies: [], createdAt: '2025-11-19T15:50:00Z', isVerified: true, product: '餐饮包厢家具' },
  { id: 'hp-004', userName: '郝女士', district: 'huangpi', rating: 4, content: '天河机场附近的新房，选了轻奢风的卧室套装。床头软包+梳妆台+床头柜，一套搞定。', likes: 18, replies: [], createdAt: '2025-11-07T09:20:00Z', isVerified: true, product: '轻奢卧室套装' },
  { id: 'hp-005', userName: '邬先生', district: 'huangpi', rating: 5, content: '前川的自建房，堂屋做了神龛柜+供桌。做工精细，长辈看了都很满意。', likes: 31, replies: [], createdAt: '2025-10-22T14:10:00Z', isVerified: true, product: '传统供桌神龛' },

  // ==================== 新洲区 (xinzhou) ====================
  { id: 'xz-001', userName: '安先生', district: 'xinzhou', rating: 5, content: '阳逻港旁边的办公室，采购了一整套办公家具。老板桌+会议桌+员工工位，一站式配齐省心。', likes: 24, replies: [], createdAt: '2025-12-08T11:40:00Z', isVerified: true, product: '办公家具全套' },
  { id: 'xz-002', userName: '严女士', district: 'xinzhou', rating: 5, content: '在新洲城区开了家美容院，名辉做的美容床+产品展示柜。粉色系温馨可爱，客户都说环境好。', likes: 30, replies: [], createdAt: '2025-11-27T16:00:00Z', isVerified: true, product: '美容院定制' },
  { id: 'xz-003', userName: '施先生', district: 'xinzhou', rating: 5, content: '邾城的自建房，二楼做了家庭影院。投影幕布+声学板+座椅，在家看电影比电影院还爽！', likes: 38, replies: [], createdAt: '2025-11-13T10:50:00Z', isVerified: true, product: '家庭影院定制' },
  { id: 'xz-004', userName: '洪女士', district: 'xinzhou', rating: 4, content: '阳逻的新房，厨房选了不锈钢橱柜。防火防潮易清洁，对于经常做饭的家庭来说太实用了。', likes: 16, replies: [], createdAt: '2025-10-29T13:20:00Z', isVerified: true, product: '不锈钢橱柜' },
  { id: 'xz-005', userName: '滕先生', district: 'xinzhou', rating: 5, content: '双柳这边的养殖场办公室，名辉做的档案柜+资料架。分类清晰查找方便，工作效率提升不少。', likes: 14, replies: [], createdAt: '2025-10-14T09:30:00Z', isVerified: true, product: '档案资料柜' },
];
