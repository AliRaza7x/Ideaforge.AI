import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Calendar, Target, Briefcase, Zap, Shield, UserCircle, Terminal } from 'lucide-react';

const Profile = () => {
  const { currentUser } = useAuth();

  if (!currentUser) return null;

  const DetailCard = ({ icon: Icon, label, value, color }) => (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all group">
      <div className="flex items-center mb-3">
        <div className={`p-2 rounded-lg bg-${color}/10 mr-3`}>
          <Icon className={`w-4 h-4 text-${color}`} />
        </div>
        <span className="text-[11px] font-mono font-bold text-gray-500 tracking-widest uppercase">{label}</span>
      </div>
      <p className="text-white font-mono text-sm pl-1">{value || 'NOT_SET'}</p>
    </div>
  );

  return (
    <div className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto custom-scrollbar relative">
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Profile Header */}
        <div className="relative mb-10 pb-10 border-b border-white/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neonGreen/5 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row items-center md:items-end gap-8 relative z-10">
            <div className="relative">
              <div className="w-32 h-32 rounded-3xl bg-darkCard border-2 border-neonGreen/30 overflow-hidden shadow-[0_0_30px_rgba(0,255,204,0.15)]">
                {currentUser.profilePic ? (
                  <img src={currentUser.profilePic} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-neonGreen/5">
                    <UserCircle className="w-16 h-16 text-neonGreen/40" />
                  </div>
                )}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-neonGreen text-black p-2 rounded-xl shadow-lg">
                <Shield size={16} fill="currentColor" />
              </div>
            </div>

            <div className="text-center md:text-left flex-1">
              <div className="inline-flex items-center space-x-2 bg-neonGreen/10 border border-neonGreen/20 px-3 py-1 rounded-md mb-4">
                <Zap className="w-3.5 h-3.5 text-neonGreen" />
                <span className="text-[10px] font-mono font-bold text-neonGreen tracking-widest uppercase">Verified Architect</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-2 font-mono uppercase tracking-tight">{currentUser.name}</h2>
              <p className="text-gray-400 font-mono text-sm flex items-center justify-center md:justify-start">
                <Mail className="w-4 h-4 mr-2 text-neonGreen/60" /> {currentUser.email}
              </p>
            </div>
          </div>
        </div>

        {/* Demographics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <DetailCard icon={Calendar} label="Age_Metric" value={currentUser.age} color="neonGreen" />
          <DetailCard icon={UserCircle} label="Gender_Spec" value={currentUser.gender} color="sky" />
          <DetailCard icon={Phone} label="Comms_Link" value={currentUser.contact} color="purple" />
          <DetailCard icon={Target} label="Primary_Goal" value={currentUser.goal} color="neonGreen" />
          <DetailCard icon={Zap} label="Exp_Tier" value={currentUser.experience} color="sky" />
        </div>

        {/* System Stats Section */}
        <div className="bg-[#050608] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
          <div className="flex items-center mb-6">
            <Terminal className="w-5 h-5 text-neonGreen mr-3" />
            <h3 className="text-lg font-bold font-mono text-white tracking-widest uppercase">Ideaforge_Stats</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-mono uppercase">Projects</p>
              <p className="text-2xl font-bold text-white font-mono">03</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-mono uppercase">Refinements</p>
              <p className="text-2xl font-bold text-white font-mono">12</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-mono uppercase">System_Tier</p>
              <p className="text-2xl font-bold text-neonGreen font-mono">ALPHA</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500 font-mono uppercase">Uptime</p>
              <p className="text-2xl font-bold text-white font-mono">99.9%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
