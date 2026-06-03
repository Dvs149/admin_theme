import { Zap } from 'lucide-react'

export default function V2ComingSoon({ icon: Icon, title, description, features = [], accent = '#00c8ff' }) {
  return (
    <div className="p-5 flex flex-col items-center justify-center min-h-[72vh] v2-fade-in">
      <div className="v2-card p-10 max-w-lg w-full text-center"
        style={{ borderColor: `${accent}22` }}>

        {/* Animated icon */}
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 rounded-2xl v2-breathe"
            style={{ border: `2px solid ${accent}30`, borderRadius: 16 }} />
          <div className="absolute inset-0 v2-ring-expand rounded-2xl"
            style={{ border: `1px solid ${accent}40`, borderRadius: 16 }} />
          <div className="w-full h-full rounded-2xl flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg,${accent}25,${accent}0a)`,
              border: `1px solid ${accent}35`,
              boxShadow: `0 0 30px ${accent}18`,
            }}>
            <Icon size={32} style={{ color: accent, filter: `drop-shadow(0 0 10px ${accent})` }} />
          </div>
        </div>

        <div className="text-[9px] font-black tracking-[.3em] mb-2" style={{ color: '#2c5472' }}>
          IN DEVELOPMENT
        </div>
        <h2 className="text-2xl font-black text-white mb-2">{title}</h2>
        <p className="text-sm leading-relaxed mb-6" style={{ color: '#4a7a9b' }}>{description}</p>

        {features.length > 0 && (
          <div className="text-left space-y-2.5 mb-6 px-2">
            <div className="text-[9px] font-black tracking-[.2em] mb-3" style={{ color: '#2c5472' }}>
              PLANNED FEATURES
            </div>
            {features.map(f => (
              <div key={f} className="flex items-center gap-2.5 text-xs" style={{ color: '#6b9dbf' }}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: accent, boxShadow: `0 0 6px ${accent}` }} />
                {f}
              </div>
            ))}
          </div>
        )}

        {/* Progress bar */}
        <div className="mb-5">
          <div className="flex justify-between text-[10px] mb-1.5">
            <span style={{ color: '#2c5472' }}>Development progress</span>
            <span className="font-black" style={{ color: accent }}>68%</span>
          </div>
          <div className="v2-track h-2">
            <div className="h-2 rounded transition-all duration-1000"
              style={{
                width: '68%',
                background: `linear-gradient(90deg,${accent}80,${accent})`,
                boxShadow: `0 0 10px ${accent}60`,
              }} />
          </div>
        </div>

        <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white v2-btn">
          <Zap size={14} className="inline mr-2" />
          Get Notified on Launch
        </button>
      </div>
    </div>
  )
}
