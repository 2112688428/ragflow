import { Link } from 'react-router-dom';
import { Target, Heart, Users, Trophy, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import TeamCard from '@/components/shared/TeamCard';
import Timeline from '@/components/shared/Timeline';
import { teamData } from '@/data/team';
import { brandInfo } from '@/data/navigation';
import { ROUTES } from '@/constants/routes';

const milestones = [
  { year: '2008', title: '公司成立', description: '名辉家具在武汉正式成立，开始专注实木家具制造。' },
  { year: '2012', title: '首获殊荣', description: '获得"湖北省著名商标"称号，产品质量获得行业认可。' },
  { year: '2015', title: '规模扩张', description: '新工厂投产，产能提升至原来的三倍，产品线扩展至全屋家具。' },
  { year: '2018', title: '绿色转型', description: '全面启用环保材料和水性漆工艺，通过FSC森林认证。' },
  { year: '2021', title: '设计突破', description: "新中式系列荣获红点设计奖，品牌影响力大幅提升。" },
  { year: '2024', title: 'AI 赋能', description: '引入 RAGFlow AI 技术，推出智能客服和知识库系统。' },
];

const values = [
  { icon: <Target size={28} />, title: '品质至上', desc: '每一道工序都精益求精，确保产品经得起时间考验。' },
  { icon: <Heart size={28} />, title: '用户为本', desc: '从用户需求出发，创造真正有价值的家居解决方案。' },
  { icon: <Users size={28} />, title: '团队协作', desc: '汇聚行业精英，以团队智慧推动持续创新。' },
  { icon: <Trophy size={28} />, title: '追求卓越', desc: '不满足于现状，始终追求更高的标准和更好的体验。' },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-20 md:py-28">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">关于我们</h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            十七年专注高品质家具制造，致力于为每一个家庭打造温馨舒适的居住空间
          </p>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">
                匠心铸就品质<br />时间见证价值
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                {brandInfo.description}
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                我们拥有现代化的生产基地，引进了德国进口的数控加工设备和意大利的涂装生产线，
                实现了从原材料到成品的全流程质量控制。目前，公司员工超过500人，
                其中研发设计人员占比达15%以上。
              </p>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-200">
                {[
                  { num: '17+', label: '年行业经验' },
                  { num: '3+', label: '企业员工' },
                  { num: '50万+', label: '服务家庭' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-bold text-primary-800">{stat.num}</p>
                    <p className="text-sm text-slate-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl opacity-20">🏭</span>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent-500 rounded-2xl flex items-center justify-center text-white shadow-xl">
                <div className="text-center">
                  <p className="text-3xl font-bold">17</p>
                  <p className="text-xs opacity-80">年</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">核心价值观</h2>
            <p className="text-slate-600">指引我们前行的信念</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-primary-50 flex items-center justify-center text-primary-700 mb-4">
                  {value.icon}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-sm text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">发展历程</h2>
            <p className="text-slate-600">一路走来的重要里程碑</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <Timeline events={milestones} />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">核心团队</h2>
            <p className="text-slate-600">一群热爱家具事业的追梦人</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamData.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold mb-4">加入名辉大家庭</h2>
          <p className="text-primary-200 mb-8 max-w-xl mx-auto">
            我们正在寻找志同道合的伙伴，一起创造更美好的未来
          </p>
          <Link to={ROUTES.CONTACT}>
            <Button variant="accent" size="lg" rightIcon={<ArrowRight size={18} />}>
              联系我们
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
