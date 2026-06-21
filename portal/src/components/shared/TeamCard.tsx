import { Linkedin, Twitter, Mail } from 'lucide-react';
import Card from '@/components/ui/Card';
import type { TeamMember } from '@/types';

interface TeamCardProps {
  member: TeamMember;
}

export default function TeamCard({ member }: TeamCardProps) {
  return (
    <Card hover className="text-center p-6">
      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary-100 to-primary-300 flex items-center justify-center text-3xl font-display font-bold text-primary-800 mb-4">
        {member.name.charAt(0)}
      </div>
      <h3 className="font-display font-semibold text-lg text-slate-900">{member.name}</h3>
      <p className="text-sm text-primary-600 font-medium mt-1">{member.position}</p>
      <p className="text-sm text-slate-600 mt-3 line-clamp-3">{member.bio}</p>
      {member.socialLinks && (
        <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-slate-100">
          {member.socialLinks.linkedin && (
            <a
              href={member.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          )}
          {member.socialLinks.twitter && (
            <a
              href={member.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              <Twitter size={16} />
            </a>
          )}
          {member.socialLinks.email && (
            <a
              href={`mailto:${member.socialLinks.email}`}
              className="p-2 rounded-full text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-colors"
            >
              <Mail size={16} />
            </a>
          )}
        </div>
      )}
    </Card>
  );
}
