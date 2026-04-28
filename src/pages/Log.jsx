import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ref, onValue } from "firebase/database";
import { database } from '../firebase';

const Log = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const logRef = ref(database, 'influenza/log');
    const unsubscribe = onValue(logRef, (snapshot) => {
      const data = snapshot.val();
      setIsLoading(false);
      
      if (data) {
        // Convert object to array: [{ date: '...', ...data }]
        const logArray = Object.keys(data).map(key => ({
          id: key,
          date: key, // Assuming key is the date/time string based on SETUP.TXT
          bpm: data[key].bpm || 0,
          suhu: data[key].suhu || 0,
          kategori: data[key].kategori || 'Normal',
          resiko: data[key].resiko || 0
        }));

        // Sort descending (newest first). 
        // Assuming the keys are chronologically sortable strings (e.g. YYYY-MM-DD HH:mm:ss or similar)
        logArray.sort((a, b) => b.id.localeCompare(a.id));
        
        setLogs(logArray);
      } else {
        setLogs([]);
      }
    });

    return () => unsubscribe();
  }, []);

  const getCategoryColor = (category) => {
    switch(category?.toLowerCase()) {
      case 'warning':
      case 'bahaya':
      case 'tinggi':
      case 'tidak':
        return 'text-error bg-error-container';
      case 'normal':
      case 'aman':
      case 'rendah':
      case 'ya':
        return 'text-primary bg-surface-container-low';
      default:
        return 'text-on-surface-variant bg-surface-variant';
    }
  };

  return (
    <div className="bg-background min-h-screen font-inter antialiased pb-10">
      {/* TopAppBar */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 border-b border-slate-200 dark:border-slate-800 shadow-sm px-4 py-3 z-50 flex items-center gap-4">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-variant transition-colors text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
          title="Back to Dashboard"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">history</span>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">Historical Logs</h1>
        </div>
      </header>

      <main className="w-full max-w-4xl mx-auto px-4 py-6 md:py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-on-surface-variant text-sm font-medium">Monitoring History</p>
          <div className="text-xs bg-surface-container-high px-3 py-1 rounded-full text-on-surface-variant">
            {logs.length} Records found
          </div>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
            <p className="text-on-surface-variant">Loading historical data...</p>
          </div>
        ) : logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4 bg-surface-container-lowest rounded-2xl border border-surface-variant/50 border-dashed">
            <div className="w-16 h-16 bg-surface-variant/50 rounded-full flex items-center justify-center mb-4 text-on-surface-variant">
              <span className="material-symbols-outlined text-3xl">history_toggle_off</span>
            </div>
            <h3 className="text-lg font-bold text-on-surface mb-2">No Data Available</h3>
            <p className="text-on-surface-variant text-sm max-w-sm">There are no historical logs recorded yet. Data will appear here once the IoT device starts syncing to the database.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {logs.map((log, index) => (
              <div key={index} className="bg-surface-container-lowest rounded-xl p-4 md:p-5 shadow-sm border border-surface-variant/40 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:shadow-md">
                
                {/* Date / Time */}
                <div className="flex items-center gap-3 md:w-1/4">
                  <div className="w-10 h-10 rounded-full bg-surface-variant/30 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-surface-variant text-[20px]">calendar_clock</span>
                  </div>
                  <div>
                    <div className="font-semibold text-on-surface text-sm">{log.date}</div>
                    <div className="text-xs text-on-surface-variant">Log Entry</div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                  {/* BPM */}
                  <div className="flex flex-col">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-[14px]">favorite</span>
                      BPM
                    </span>
                    <span className="font-bold text-on-surface">{log.bpm}</span>
                  </div>

                  {/* Temp */}
                  <div className="flex flex-col">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-[14px]">device_thermostat</span>
                      Temp
                    </span>
                    <span className="font-bold text-on-surface">{log.suhu} °C</span>
                  </div>

                  {/* Risk */}
                  <div className="flex flex-col">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-[14px]">coronavirus</span>
                      Risk
                    </span>
                    <span className="font-bold text-on-surface">{log.resiko}%</span>
                  </div>

                  {/* Category */}
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-on-surface-variant flex items-center gap-1 mb-1">
                      <span className="material-symbols-outlined text-[14px]">shield</span>
                      Status
                    </span>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full capitalize ${getCategoryColor(log.kategori)}`}>
                      {log.kategori}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Log;
