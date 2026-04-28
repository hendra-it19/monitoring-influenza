import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ref, onValue } from "firebase/database";
import { database } from '../firebase';

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({
    bpm: 0,
    suhu: 0,
    kategori: 'Normal',
    resiko: 0
  });

  const [userName, setUserName] = useState('');
  const [showNameModal, setShowNameModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [inputName, setInputName] = useState('');

  // SVG Animation Path Ref
  const pathRef = useRef(null);

  useEffect(() => {
    // Check Local Storage for user name
    const storedName = localStorage.getItem('userName');
    if (!storedName) {
      setShowNameModal(true);
    } else {
      setUserName(storedName);
    }

    // Firebase Data Fetching
    const realtimeRef = ref(database, 'influenza/realtime');
    const unsubscribe = onValue(realtimeRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        setData({
          bpm: val.bpm || 0,
          suhu: val.suhu || 0,
          kategori: val.kategori || 'Normal',
          resiko: val.resiko || 0
        });
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSaveName = (e) => {
    e.preventDefault();
    if (inputName.trim() !== '') {
      localStorage.setItem('userName', inputName.trim());
      setUserName(inputName.trim());
      setShowNameModal(false);
    }
  };

  // Determine styles based on category
  const getCategoryStyles = (category) => {
    switch (category?.toLowerCase()) {
      case 'warning':
      case 'bahaya':
      case 'tinggi':
      case 'tidak':
        return 'bg-error-container text-on-error-container border-error/20';
      case 'normal':
      case 'aman':
      case 'rendah':
      case 'ya':
        return 'bg-surface-container-low text-primary border-surface-variant/40';
      default:
        return 'bg-error-container text-on-error-container border-error/20';
    }
  };

  return (
    <>
      {/* Name Input Modal Overlay */}
      {showNameModal && (
        <div className="fixed inset-0 z-100 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-[90%] max-w-[350px] shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto mb-4">
              <span className="material-symbols-outlined text-[32px]">account_circle</span>
            </div>
            <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-2">Welcome!</h2>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-6 text-sm px-2">Please enter your name to personalize your monitoring dashboard.</p>
            <form onSubmit={handleSaveName} className="space-y-4">
              <div>
                <input
                  type="text"
                  autoFocus
                  required
                  value={inputName}
                  onChange={(e) => setInputName(e.target.value)}
                  placeholder="e.g. Dr. Yudi"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-center"
                />
              </div>
              <button type="submit" className="w-full bg-primary text-white font-semibold py-3 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all">
                Continue to Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Modal Overlay */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-100 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-[90%] max-w-[350px] shadow-2xl">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mx-auto mb-4">
              <span className="material-symbols-outlined text-[32px]">manage_accounts</span>
            </div>
            <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-2">Change Name?</h2>
            <p className="text-center text-slate-500 dark:text-slate-400 mb-6 text-sm px-2">Are you sure you want to change your current profile name?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirmModal(false)}
                className="w-1/2 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowConfirmModal(false);
                  setInputName(userName);
                  setShowNameModal(true);
                }}
                className="w-1/2 bg-primary text-white font-semibold py-3 rounded-xl shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all"
              >
                Yes, Change
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-background text-on-surface font-body-md text-body-md min-h-screen pb-10 antialiased overflow-x-hidden">
        {/* TopAppBar */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md font-inter tracking-tight w-full sticky top-0 border-b border-slate-200 dark:border-slate-800 shadow-sm flex justify-between items-center px-6 py-3 z-50">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400" style={{ fontVariationSettings: "'FILL' 1" }}>clinical_notes</span>
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">Vitals Monitor</span>
          </div>
          <div className="flex items-center">
            <button
              onClick={() => setShowConfirmModal(true)}
              title="Change Name"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border border-primary/20 hover:bg-primary/20 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              {userName ? userName.charAt(0).toUpperCase() : 'U'}
            </button>
          </div>
        </header>

        {/* Main Content Canvas */}
        <main className="w-full max-w-[1440px] mx-auto px-6 py-8 md:py-10">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider mb-1">ID: #9824 • Ward 4B</p>
              <h1 className="font-h1 text-h1 text-on-surface truncate max-w-[300px] md:max-w-none">Good morning, <br className="md:hidden" />{userName || 'User'}</h1>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 self-start md:self-auto">
              <button
                onClick={() => navigate('/log')}
                className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-variant text-on-surface px-4 py-2 rounded-full border border-surface-variant/40 shadow-sm transition-all text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-[18px]">history</span>
                View Logs
              </button>
              <div className="flex items-center gap-2 bg-tertiary-container/10 px-4 py-2 rounded-full border border-tertiary/20 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary animate-pulse"></span>
                <span className="font-label-md text-label-md text-tertiary uppercase tracking-wider">Live Sync Active</span>
              </div>
            </div>
          </div>

          {/* Bento Grid Dashboard */}
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            {/* Heart Rate Card */}
            <div className="col-span-12 md:col-span-8 bg-surface-container-lowest rounded-xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,88,188,0.05)] border border-surface-variant/40 flex flex-col justify-between relative overflow-hidden group min-h-[220px]">
              <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="font-h3 text-h3 text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                  Heart Rate
                </h3>
                <div className={`w-3 h-3 rounded-full bg-error shadow-[0_0_12px_rgba(186,26,26,0.8)] ${data.bpm > 0 ? 'animate-pulse' : ''}`} style={{ animationDuration: data.bpm > 0 ? `${60 / data.bpm}s` : '1s' }}></div>
              </div>
              <div className="flex items-end gap-2 mb-6 relative z-10">
                <div className="text-5xl md:text-6xl font-bold tracking-tight text-error leading-none">{data.bpm}</div>
                <div className="font-label-md text-label-md text-on-surface-variant mb-1">BPM</div>
                <div className="ml-auto flex items-center gap-1 bg-error-container text-on-error-container px-2 py-1 rounded-md">
                  <span className="material-symbols-outlined text-[16px] animate-bounce">trending_up</span>
                  <span className="font-label-md text-label-md">Live</span>
                </div>
              </div>

              {/* Dynamic SVG Animation based on BPM */}
              <div className="w-full h-32 absolute bottom-0 left-0 right-0 z-0 opacity-80 overflow-hidden flex items-end">
                <svg className="w-[200%] h-full" preserveAspectRatio="none" viewBox="0 0 200 40">
                  <defs>
                    <linearGradient id="hrGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#ba1a1a" stopOpacity="0.15"></stop>
                      <stop offset="100%" stopColor="#ba1a1a" stopOpacity="0"></stop>
                    </linearGradient>
                  </defs>
                  <g style={{
                    animation: data.bpm > 0 ? `slide ${60 / data.bpm * 2}s linear infinite` : 'none',
                    transformOrigin: 'center'
                  }}>
                    <path d="M0,30 C10,30 15,30 20,30 L25,5 L30,35 L35,30 C45,30 50,30 55,30 L60,15 L65,35 L70,30 C80,30 90,30 100,30 C110,30 115,30 120,30 L125,5 L130,35 L135,30 C145,30 150,30 155,30 L160,15 L165,35 L170,30 C180,30 190,30 200,30 L200,40 L0,40 Z" fill="url(#hrGradient)"></path>
                    <path d="M0,30 C10,30 15,30 20,30 L25,5 L30,35 L35,30 C45,30 50,30 55,30 L60,15 L65,35 L70,30 C80,30 90,30 100,30 C110,30 115,30 120,30 L125,5 L130,35 L135,30 C145,30 150,30 155,30 L160,15 L165,35 L170,30 C180,30 190,30 200,30" fill="none" stroke="#ba1a1a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                  </g>
                </svg>
              </div>
              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes slide {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(-50%); }
                }
              `}} />
            </div>

            {/* Body Temperature Card */}
            <div className="col-span-6 md:col-span-4 bg-surface-container-lowest rounded-xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,88,188,0.05)] border border-surface-variant/40 flex flex-col justify-between overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-h3 text-h3 text-on-surface flex items-center gap-1 md:gap-2 truncate">
                  <span className="material-symbols-outlined text-primary text-xl">device_thermostat</span>
                  <span className="truncate">Temp</span>
                </h3>
                <div className="w-2 h-2 rounded-full bg-tertiary shrink-0 mt-1.5"></div>
              </div>
              <div className="mt-auto">
                <div className="flex items-end gap-1 flex-wrap">
                  <span className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-on-surface leading-none break-all">{data.suhu}</span>
                  <span className="font-h3 text-h3 text-on-surface-variant mb-1 shrink-0">°C</span>
                </div>
                <div className="font-body-md text-body-md text-outline mt-2 truncate">{(data.suhu * 9 / 5 + 32).toFixed(1)} °F</div>
                {/* Simplified Visual Indicator */}
                <div className="w-full h-1.5 bg-surface-variant rounded-full mt-4 overflow-hidden flex">
                  <div className="h-full bg-primary transition-all duration-500" style={{ width: `${Math.min((data.suhu / 40) * 100, 100)}%` }}></div>
                </div>
              </div>
            </div>

            {/* Category Status Card */}
            <div className={`col-span-6 md:col-span-4 rounded-xl p-5 md:p-6 shadow-[0_4px_20px_rgba(186,26,26,0.15)] border flex flex-col justify-between relative overflow-hidden transition-colors duration-500 ${getCategoryStyles(data.kategori)}`}>
              <div className="absolute -right-6 -bottom-6 opacity-[0.07] rotate-[-15deg]">
                <span className="material-symbols-outlined" style={{ fontSize: '120px', fontVariationSettings: "'FILL' 1" }}>warning</span>
              </div>
              <div className="relative z-10 flex-1 flex flex-col">
                <h3 className="font-h3 text-h3 mb-2 flex items-center gap-1 md:gap-2 truncate">
                  <span className="material-symbols-outlined text-xl">shield</span>
                  <span className="truncate">Category</span>
                </h3>
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight mt-auto capitalize wrap-break-word">{data.kategori}</div>
                <p className="text-xs opacity-90 mt-2 line-clamp-2">Automated status assessment based on vital signs.</p>
              </div>
            </div>

            {/* Influenza Risk Card */}
            <div className="col-span-12 md:col-span-8 bg-surface-container-lowest rounded-xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,88,188,0.05)] border border-surface-variant/40 flex flex-col justify-center">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-h3 text-h3 text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary">coronavirus</span>
                  Influenza Risk
                </h3>
                <span className="font-label-md text-label-md bg-tertiary-container/20 text-tertiary px-3 py-1 rounded-md uppercase tracking-wider shrink-0 text-center">
                  {data.resiko < 30 ? 'Low Risk' : data.resiko < 70 ? 'Mod Risk' : 'High Risk'}
                </span>
              </div>
              <div className="flex items-end gap-2 mb-2 mt-2">
                <span className="text-4xl md:text-5xl font-bold tracking-tight text-on-surface leading-none">{data.resiko}</span>
                <span className="font-label-md text-label-md text-on-surface-variant mb-1">% Probability</span>
              </div>
              {/* Progress Bar */}
              <div className="w-full h-3 bg-surface-variant rounded-full overflow-hidden mt-2">
                <div className="h-full bg-secondary rounded-full transition-all duration-1000 ease-out" style={{ width: `${Math.min(data.resiko, 100)}%` }}></div>
              </div>
              <p className="font-body-sm text-body-sm text-outline mt-3">Algorithmic risk assessment based on real-time vitals and local epidemiological data overlays.</p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;
