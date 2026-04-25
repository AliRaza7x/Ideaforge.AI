import { useState, useEffect } from 'react';
import { Terminal, Lock, Mail, User, ArrowRight, Camera, Phone, UserCircle, Briefcase, Target, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const InputField = ({ label, icon: Icon, name, type = "text", placeholder, options, value, onChange }) => (
  <div className="space-y-1">
    <label className="text-[11px] font-mono font-bold text-gray-500 uppercase tracking-widest pl-1">{label}</label>
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Icon className="h-4 w-4 text-gray-500" />
      </div>
      {options ? (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className="w-full bg-[#050608] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white appearance-none focus:outline-none focus:border-neonGreen/50 font-mono text-sm"
        >
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          required
          value={value}
          onChange={onChange}
          className="w-full bg-[#050608] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-neonGreen/50 transition-all font-mono text-sm"
          placeholder={placeholder}
        />
      )}
    </div>
  </div>
);

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    age: '',
    contact: '',
    gender: 'Other',
    role: '',
    goal: '',
    experience: 'Intermediate',
    profilePic: ''
  });
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);
  const { currentUser, signup } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePic: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    try {
      signup(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message === 'AUTH_USER_EXISTS' ? 'This email is already in the system.' : 'System error during registration.');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 mt-[-20px] md:mt-[-40px]">
      <div className="w-full max-w-lg bg-darkCard/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-neonGreen/15 blur-[80px] rounded-full pointer-events-none"></div>
        
        <div className="text-center mb-8 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-neonGreen/10 flex items-center justify-center mx-auto mb-4 border border-neonGreen/20 shadow-[0_0_20px_rgba(0,255,204,0.15)]">
            <Terminal className="w-8 h-8 text-neonGreen" />
          </div>
          <h2 className="text-2xl font-bold font-mono text-white tracking-widest uppercase">Ideaforge_Identity</h2>
          <p className="text-gray-400 mt-2 text-sm font-mono tracking-tighter">Initialize your product architect profile</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-mono animate-shake">
            [ERROR_LOG]: {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4 relative z-10">
          {step === 1 ? (
            <div className="space-y-4 animate-slide-right">
              <div className="flex flex-col items-center mb-6">
                <div className="relative group cursor-pointer">
                  <div className="w-24 h-24 rounded-2xl bg-[#050608] border-2 border-dashed border-white/10 flex items-center justify-center overflow-hidden transition-all group-hover:border-neonGreen/50">
                    {formData.profilePic ? (
                      <img src={formData.profilePic} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Camera className="w-8 h-8 text-gray-600 group-hover:text-neonGreen transition-colors" />
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-neonGreen text-black p-1.5 rounded-lg shadow-lg">
                    <Zap size={14} fill="currentColor" />
                  </div>
                </div>
                <p className="text-[10px] font-mono text-gray-500 mt-3 tracking-widest uppercase">Upload_Avatar (Optional)</p>
              </div>

              <InputField label="Ident_Name" icon={User} name="name" value={formData.name} onChange={handleChange} placeholder="Full Name" />
              <InputField label="Ident_Email" icon={Mail} name="email" value={formData.email} onChange={handleChange} type="email" placeholder="user@domain.com" />
              <InputField label="Passkey" icon={Lock} name="password" value={formData.password} onChange={handleChange} type="password" placeholder="••••••••" />
              
              <button
                type="button"
                onClick={() => setStep(2)}
                disabled={!formData.name || !formData.email || !formData.password}
                className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white font-bold font-mono tracking-widest flex items-center justify-center transition-all mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                NEXT_SEQUENCE <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-slide-left">
              <div className="grid grid-cols-2 gap-4">
                <InputField label="Age_Val" icon={UserCircle} name="age" value={formData.age} onChange={handleChange} type="number" placeholder="24" />
                <InputField label="Gender_Ref" icon={UserCircle} name="gender" value={formData.gender} onChange={handleChange} options={['Male', 'Female', 'Other', 'Prefer not to say']} />
              </div>
              <InputField label="Contact_Num" icon={Phone} name="contact" value={formData.contact} onChange={handleChange} type="tel" placeholder="+1 (555) 000-0000" />
              <InputField label="System_Goal" icon={Target} name="goal" value={formData.goal} onChange={handleChange} placeholder="e.g. Build an MVP" />
              <InputField label="Exp_Level" icon={Zap} name="experience" value={formData.experience} onChange={handleChange} options={['Beginner', 'Intermediate', 'Expert', 'Legendary']} />

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-gray-400 font-bold font-mono tracking-widest transition-all"
                >
                  PREVIOUS
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-4 bg-neonGreen/20 hover:bg-neonGreen/30 border border-neonGreen/40 rounded-xl text-neonGreen font-bold font-mono tracking-widest flex items-center justify-center transition-all shadow-[0_0_20px_rgba(0,255,204,0.15)]"
                >
                  COMPLETE_SIGNUP <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          )}
        </form>

        <p className="mt-8 text-center text-[11px] text-gray-500 relative z-10 font-mono tracking-widest uppercase">
          ALREADY_REGISTERED? <Link to="/login" className="text-neonGreen hover:text-white transition-colors">INITIATE_LOGIN</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
