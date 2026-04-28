const Splash = () => {
  return (
    <>
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tertiary/5 rounded-full blur-[100px]"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center space-y-xl min-h-screen">
        <div className="relative flex items-center justify-center w-32 h-32 rounded-full bg-surface-container-lowest shadow-[0_12px_40px_rgba(0,88,188,0.15)] border border-surface-variant">
          {/* Animated Spinner Ring */}
          <div className="absolute -inset-base rounded-full border-[3px] border-transparent border-t-primary border-r-primary/50 animate-spin"></div>

          <span className="material-symbols-outlined text-[64px] text-primary relative z-10" data-icon="vital_signs" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>
            vital_signs
          </span>
          <div className="absolute inset-0 rounded-full border border-primary/20 scale-[1.15] animate-pulse"></div>
        </div>

        <div className="flex flex-col items-center space-y-sm text-center mt-8">
          <h1 className="font-display text-display text-on-surface">VitalLink Health System</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">Clinical Precision. Reliable Monitoring.</p>
        </div>

        <div className="flex flex-col items-center mt-12 w-64">
          <div className="w-full h-1 bg-surface-variant rounded-full overflow-hidden mb-4">
            <div className="h-full bg-primary rounded-full animate-[progress_3s_ease-in-out_forwards]" style={{ width: '0%' }}></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1 items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
            <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">Initializing system...</span>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes progress {
            0% { width: 0%; }
            50% { width: 70%; }
            100% { width: 100%; }
          }
        `}} />
      </main>
    </>
  );
};

export default Splash;
