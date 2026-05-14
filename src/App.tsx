import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Radar, 
  Vote, 
  UserRoundCheck, 
  AlertTriangle, 
  Building2, 
  Lock, 
  Search,
  ChevronRight,
  Menu,
  X,
  Plus,
  UserRound,
  Settings,
  Activity,
  Table,
  Banknote,
  Scale,
  HandHeart,
  Bird,
  AlertOctagon,
  TrendingUp,
  FileText,
  Network,
  Clock,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { View, Bandit, BusinessEntity, Proposal, Transaction, SearchHistoryItem } from './types';
import { analyzePrompt } from './services/gemini';
import ReactMarkdown from 'react-markdown';
import CapitalFlowVisualizer from './components/CapitalFlowVisualizer';
import EntityNetworkGraph from './components/EntityNetworkGraph';

// --- Components ---

const Sidebar = ({ currentView, setView }: { currentView: View, setView: (v: View) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Main Dashboard', icon: Building2, info: 'Active' },
    { id: 'radar', label: 'Economic Radar', icon: Radar, info: 'Real-time' },
    { id: 'democracy', label: 'Direct Democracy', icon: Vote, info: '12 VOTE' },
    { id: 'banking', label: 'Citizen Banking', icon: Banknote, info: 'Dividend' },
    { id: 'peace', label: 'Peace & Justice', icon: Bird, info: 'Crime Report' },
    { id: 'shield', label: 'Legal Shield', icon: ShieldCheck, info: 'Defense' },
    { id: 'privacy', label: 'Privacy Guard', icon: Lock, info: 'Encrypted' },
    { id: 'profile', label: 'Citizen Profile', icon: UserRound, info: 'Identity' },
  ];

  return (
    <nav className="w-64 border-r border-white/10 bg-[#080808] p-4 flex flex-col gap-6 h-full select-none">
      <section>
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 italic">Main Modules</h3>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li
              key={item.id}
              onClick={() => setView(item.id as View)}
              className={cn(
                "p-2 rounded text-sm flex items-center justify-between cursor-pointer transition-all border",
                currentView === item.id 
                  ? "bg-blue-600/10 border-blue-600/30 text-blue-400" 
                  : "border-transparent text-slate-400 hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-2">
                <item.icon size={14} className={currentView === item.id ? "text-blue-400" : "text-slate-500"} />
                <span>{item.label}</span>
              </div>
              <span className={cn(
                "text-[10px] opacity-70 italic px-1.5 py-0.5 rounded font-bold",
                item.info === '12 VOTE' ? "bg-red-500 text-white not-italic" : ""
              )}>
                {item.info}
              </span>
            </li>
          ))}
        </ul>
      </section>
      
      <section className="mt-auto">
        <div className="p-4 border border-white/10 rounded bg-white/[0.02]">
          <div className="text-[10px] text-slate-500 uppercase font-bold mb-1">Current Savings</div>
          <div className="text-xl font-mono text-green-400">€1,420.00</div>
          <div className="text-[9px] text-slate-500 mt-1 italic">Parasitic fees deflected (Parking, Tolls)</div>
        </div>
      </section>
    </nav>
  );
};

const Dashboard = () => {
  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500 h-full overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Main Dashboard <span className="text-slate-500">/ Global Overview</span></h2>
          <p className="text-slate-400 text-sm">Your privacy is sacred. Public crime is transparent.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded text-xs hover:bg-white/10 transition-colors">System Health</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded text-xs font-bold shadow-lg shadow-blue-900/40 hover:bg-blue-500 transition-all">GENERATE REPORT</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Active Alerts', val: '12', sub: 'Bandit alerts in region', color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Transparent Entities', val: '1,204', sub: 'Entities under audit', color: 'text-blue-400', bg: 'bg-blue-400/10' },
          { label: 'AI Reasonability Score', val: '1.85', sub: 'Your social impact weighting', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
        ].map((card, i) => (
          <div key={i} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
            <div className="text-[10px] text-slate-500 uppercase font-bold mb-2 tracking-widest">{card.label}</div>
            <div className={cn("text-3xl font-mono mb-1", card.color)}>{card.val}</div>
            <div className="text-[9px] text-slate-500 italic lowercase">{card.sub}</div>
          </div>
        ))}
      </div>

      <div className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden flex flex-col min-h-0">
        <div className="grid grid-cols-6 p-3 bg-white/5 border-b border-white/10 text-[10px] uppercase font-bold tracking-widest text-slate-400">
          <div className="col-span-2">Origin</div>
          <div>Destination</div>
          <div>Resource</div>
          <div>Audit Note</div>
          <div className="text-right">Risk Level</div>
        </div>
        
        <div className="flex-1 font-mono text-xs overflow-y-auto">
          {[
            { from: "Company X", to: "Offshore B", am: "€1.2M", desc: "No evidence of service delivery detected.", alert: true, res: "REDACTED" },
            { from: "Public Fund", to: "Contractor Y", am: "€450k", desc: "Nepotism detected (Bandit Score: 85)", alert: true, res: "FLAGGED" },
            { from: "Citizen A", to: "Local Store", am: "€45", desc: "Standard private consumption.", alert: false, res: "CLEARED" },
            { from: "Tech Startup", to: "Automation Dev", am: "€15k", desc: "Verified knowledge asset investment.", alert: false, res: "VERIFIED" },
          ].map((tx, i) => (
            <div key={i} className={cn(
              "grid grid-cols-6 p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors",
              tx.alert ? "bg-red-600/5 hover:bg-red-600/10" : ""
            )}>
              <div className="col-span-2 flex flex-col">
                <span className={cn(tx.alert ? "text-red-500" : "text-blue-400")}>{tx.from}</span>
                <span className="text-[10px] text-slate-500">ID: HR-{(i+1)*128}-X</span>
              </div>
              <div className="text-slate-300 italic uppercase">{tx.to}</div>
              <div className={cn("text-[10px]", tx.alert ? "text-red-400" : "text-green-400")}>{tx.am}</div>
              <div className="text-[10px] text-slate-500 truncate pr-4">{tx.desc}</div>
              <div className={cn("text-right font-bold uppercase tracking-tighter", tx.alert ? "text-red-500" : "text-green-500")}>{tx.res}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EconomicRadar = () => {
  const [search, setSearch] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [displayMode, setDisplayMode] = useState<'table' | 'flow' | 'graph'>('table');
  const [selectedBandit, setSelectedBandit] = useState<Bandit | null>(null);
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>(() => {
    const saved = localStorage.getItem('civitas_search_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [showHistory, setShowHistory] = useState(false);

  const [alertSettings, setAlertSettings] = useState({
    banditScoreThreshold: 8.0,
    anomalyThreshold: 500000, 
    triggerOnStatusChange: true,
  });

  React.useEffect(() => {
    localStorage.setItem('civitas_search_history', JSON.stringify(searchHistory));
  }, [searchHistory]);

  const addToHistory = (query: string) => {
    if (!query.trim()) return;
    const newItem: SearchHistoryItem = {
      id: crypto.randomUUID(),
      query: query.trim(),
      timestamp: Date.now()
    };
    // Keep last 10 unique searches
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item.query.toLowerCase() !== query.trim().toLowerCase());
      return [newItem, ...filtered].slice(0, 10);
    });
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('civitas_search_history');
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      addToHistory(search);
      setShowHistory(false);
    }
  };

  const bandits: Bandit[] = [
    { id: '1', name: 'John "Shell" Doe', type: 'Corrupt Official', score: 9.8, lastKnownActivity: 'Phantom land buyout', status: 'Blocked' },
    { id: '2', name: 'Mark P. (The Mole)', type: 'Phantom Director', score: 7.5, lastKnownActivity: 'Opened 5 entities in 48h', status: 'Wanted' },
    { id: '3', name: 'Cartel Group Z', type: 'Organized Crime', score: 10.0, lastKnownActivity: 'Construction resource laundering', status: 'Active' },
  ];

  const transactions: Record<string, Transaction[]> = {
    '1': [
      { id: 'tx1', date: '2026-05-10', amount: 500000, currency: '€', counterparty: 'Offshore Paradise Ltd', purpose: 'Consulting Services' },
      { id: 'tx2', date: '2026-05-12', amount: 250000, currency: '€', counterparty: 'City Development Fund', purpose: 'Land Acquisition' },
      { id: 'tx5', date: '2026-05-14', amount: 20000, currency: '€', counterparty: 'Private Account X', purpose: 'Unexplained Transfer' },
    ],
    '2': [
      { id: 'tx3', date: '2026-05-01', amount: 15000, currency: '€', counterparty: 'Firma Fantom 1', purpose: 'Administrative Fees' },
    ],
    '3': [
      { id: 'tx4', date: '2026-04-20', amount: 2000000, currency: '€', counterparty: 'Unknown Source', purpose: 'Resource Laundering' },
      { id: 'tx6', date: '2026-04-25', amount: 1500000, currency: '€', counterparty: 'Concrete Supply Co', purpose: 'Phantom Construction' },
    ]
  };

  const isAlertTriggered = (bandit: Bandit) => {
    return bandit.score >= alertSettings.banditScoreThreshold || 
           (alertSettings.triggerOnStatusChange && (bandit.status === 'Wanted' || bandit.status === 'Blocked'));
  };

  return (
    <div className="flex-1 flex flex-col animate-in slide-in-from-bottom-4 duration-500 h-full relative">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Economic Radar <span className="text-slate-500">/ Global Transparency</span></h2>
          <p className="text-slate-400 text-sm">Digital Panopticon: Real-time capital flow & entity transparency.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input 
              type="text" 
              placeholder="Search Entities..." 
              className="bg-white/5 border border-white/10 rounded h-9 pl-9 pr-4 text-xs w-48 focus:outline-none focus:border-blue-500 transition-all font-mono"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleSearchKeyPress}
              onFocus={() => setShowHistory(true)}
              onBlur={() => setTimeout(() => setShowHistory(false), 200)}
            />
            
            <AnimatePresence>
              {showHistory && searchHistory.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-[#0a0a0a] border border-white/10 rounded overflow-hidden z-20 shadow-2xl"
                >
                  <div className="p-2 border-b border-white/5 flex justify-between items-center bg-white/5">
                    <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest italic">Recent Searches</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        clearHistory();
                      }}
                      className="text-[9px] text-red-500 hover:text-red-400 font-bold uppercase tracking-tighter flex items-center gap-1"
                    >
                      <Trash2 size={10} /> Clear
                    </button>
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    {searchHistory.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => {
                          setSearch(item.query);
                          setShowHistory(false);
                        }}
                        className="p-2 hover:bg-white/5 cursor-pointer flex items-center justify-between group transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Clock size={10} className="text-slate-500" />
                          <span className="text-[10px] text-slate-300 font-mono">{item.query}</span>
                        </div>
                        <span className="text-[8px] text-slate-600 font-mono hidden group-hover:block">
                          {new Date(item.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded text-xs font-bold hover:bg-white/10 transition-colors uppercase tracking-widest flex items-center gap-2"
          >
            <Settings size={14} /> Configure
          </button>
          
          <div className="flex bg-white/5 border border-white/10 rounded h-9 overflow-hidden">
            <button 
              onClick={() => setDisplayMode('table')}
              className={cn(
                "px-3 flex items-center justify-center transition-all",
                displayMode === 'table' ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-white/5"
              )}
            >
              <Table size={14} />
            </button>
            <button 
              onClick={() => setDisplayMode('flow')}
              className={cn(
                "px-3 flex items-center justify-center transition-all",
                displayMode === 'flow' ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-white/5"
              )}
            >
              <Activity size={14} />
            </button>
            <button 
              onClick={() => setDisplayMode('graph')}
              className={cn(
                "px-3 flex items-center justify-center transition-all",
                displayMode === 'graph' ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-white/5"
              )}
            >
              <Network size={14} />
            </button>
          </div>

          <button className="px-4 py-2 bg-red-600 text-white rounded text-xs font-bold shadow-lg shadow-red-900/40 hover:bg-red-500 transition-all">ALERT: RED TAB ACTIVATED</button>
        </div>
      </div>

      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-6 p-6 bg-[#0a0a0a] border border-blue-500/30 rounded-lg grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 italic">Bandit Score Threshold</label>
              <input 
                type="range" 
                min="0" 
                max="10" 
                step="0.1"
                value={alertSettings.banditScoreThreshold}
                onChange={(e) => setAlertSettings({...alertSettings, banditScoreThreshold: parseFloat(e.target.value)})}
                className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between mt-2 text-[10px] font-mono">
                <span className="text-slate-500">Sensitive</span>
                <span className="text-blue-400 font-bold">{alertSettings.banditScoreThreshold}</span>
                <span className="text-slate-500">Critical</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 italic">Flow Anomaly Limit (€)</label>
              <input 
                type="number" 
                value={alertSettings.anomalyThreshold}
                onChange={(e) => setAlertSettings({...alertSettings, anomalyThreshold: parseInt(e.target.value) || 0})}
                className="w-full bg-[#050505] border border-white/10 rounded px-3 py-1 text-xs font-mono text-blue-400 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic cursor-pointer flex items-center gap-2">
                <input 
                  type="checkbox"
                  checked={alertSettings.triggerOnStatusChange}
                  onChange={(e) => setAlertSettings({...alertSettings, triggerOnStatusChange: e.target.checked})}
                  className="w-4 h-4 rounded border-white/10 bg-white/5 accent-blue-600"
                />
                Status Change Alert
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {displayMode === 'table' ? (
          <motion.div 
            key="table"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden flex flex-col min-h-0"
          >
            <div className="grid grid-cols-6 p-3 bg-white/5 border-b border-white/10 text-[10px] uppercase font-bold tracking-widest text-slate-400">
              <div className="col-span-2">Business Entity</div>
              <div>Real Owner</div>
              <div>Capital Flow</div>
              <div>Bandit Score</div>
              <div className="text-right">Status</div>
            </div>
            
            <div className="flex-1 font-mono text-xs overflow-y-auto">
              {bandits.filter(b => 
                b.name.toLowerCase().includes(search.toLowerCase()) || 
                b.type.toLowerCase().includes(search.toLowerCase()) ||
                b.status.toLowerCase().includes(search.toLowerCase())
              ).map((bandit) => {
                const isAlert = isAlertTriggered(bandit);
                return (
                  <div 
                    key={bandit.id} 
                    onClick={() => setSelectedBandit(bandit)}
                    className={cn(
                      "grid grid-cols-6 p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer group",
                      isAlert ? "bg-red-600/5 hover:bg-red-600/10" : ""
                    )}
                  >
                    <div className="col-span-2 flex flex-col uppercase">
                      <span className={cn("group-hover:text-blue-500 transition-colors", isAlert ? "text-red-500 font-bold" : "text-blue-400")}>{bandit.name}</span>
                      <span className="text-[10px] text-slate-500">ID: {(bandit.id.padStart(4, '0'))}-BANDIT</span>
                    </div>
                    <div className="text-slate-300 italic uppercase">{bandit.type}</div>
                    <div className={cn("text-[10px]", isAlert ? "text-red-400" : "text-green-400")}>{bandit.lastKnownActivity}</div>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className={cn("h-full transition-all duration-1000", isAlert ? "bg-red-500" : "bg-blue-400")} style={{ width: `${(bandit.score / 10) * 100}%` }}></div>
                      </div>
                      <span className={cn("text-[10px]", isAlert ? "text-red-500" : "")}>{bandit.score}</span>
                    </div>
                    <div className={cn("text-right font-bold uppercase", isAlert ? "text-red-500" : "text-slate-400")}>{bandit.status}</div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ) : displayMode === 'flow' ? (
          <motion.div 
            key="flow"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex-1 min-h-0"
          >
            <CapitalFlowVisualizer />
          </motion.div>
        ) : (
          <motion.div 
            key="graph"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 min-h-0"
          >
            <EntityNetworkGraph />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side Panel/Modal for Transaction History */}
      <AnimatePresence>
        {selectedBandit && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
            onClick={() => setSelectedBandit(null)}
          >
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl bg-[#080808] border-l border-white/10 h-full flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a0a0a]">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-10 h-10 rounded flex items-center justify-center font-bold text-white",
                    isAlertTriggered(selectedBandit) ? "bg-red-600" : "bg-blue-600"
                  )}>
                    {selectedBandit.name[0]}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white uppercase tracking-tight">{selectedBandit.name}</h3>
                    <p className="text-[10px] text-slate-500 font-mono italic">Entity Audit // {selectedBandit.type}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedBandit(null)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-500 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                <section>
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 italic border-b border-white/5 pb-2">Risk Assessment</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded">
                      <div className="text-[9px] text-slate-500 uppercase font-mono mb-1">Bandit Score</div>
                      <div className={cn("text-2xl font-mono", isAlertTriggered(selectedBandit) ? "text-red-500" : "text-blue-400")}>{selectedBandit.score.toFixed(1)}/10.0</div>
                    </div>
                    <div className="p-4 bg-white/[0.02] border border-white/5 rounded">
                      <div className="text-[9px] text-slate-500 uppercase font-mono mb-1">Registry Status</div>
                      <div className={cn("text-2xl font-mono", isAlertTriggered(selectedBandit) ? "text-red-500" : "text-slate-200")}>{selectedBandit.status}</div>
                    </div>
                  </div>
                </section>

                <section className="grid grid-cols-3 gap-2 py-4 border-y border-white/5 bg-white/[0.01]">
                  <div className="text-center">
                    <div className="text-[8px] text-slate-500 uppercase font-mono">Inflow</div>
                    <div className="text-xs font-mono text-emerald-400">€0.00</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[8px] text-slate-500 uppercase font-mono">Outflow</div>
                    <div className="text-xs font-mono text-red-500">
                      €{(transactions[selectedBandit.id] || []).reduce((acc, tx) => acc + tx.amount, 0).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[8px] text-slate-500 uppercase font-mono">Net Flow</div>
                    <div className="text-xs font-mono text-slate-300">
                      €{(transactions[selectedBandit.id] || []).reduce((acc, tx) => acc + tx.amount, 0).toLocaleString()}
                    </div>
                  </div>
                </section>

                <section>
                  <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 italic border-b border-white/5 pb-2">Transaction History // Token Ledger</h4>
                  <div className="space-y-4">
                    {(transactions[selectedBandit.id] || []).length > 0 ? (
                      transactions[selectedBandit.id].map((tx) => (
                        <div key={tx.id} className="p-4 bg-white/[0.01] border border-white/5 rounded hover:border-blue-500/30 transition-all group">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="text-xs font-bold text-white uppercase tracking-tight">{tx.counterparty}</div>
                              <div className="text-[9px] text-slate-500 font-mono">{tx.date} // TX-ID: {tx.id.toUpperCase()}</div>
                            </div>
                            <div className={cn(
                              "text-sm font-mono font-bold",
                              tx.amount > 100000 ? "text-red-500" : "text-emerald-400"
                            )}>
                              {tx.amount > 0 ? '-' : '+'}{tx.currency}{tx.amount.toLocaleString()}
                            </div>
                          </div>
                          <div className="text-[10px] text-slate-400 italic bg-white/5 px-2 py-1 rounded inline-block">
                            Purpose: {tx.purpose}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 text-slate-500 italic text-sm">
                        No transactions detected for this entity node.
                      </div>
                    )}
                  </div>
                </section>

                <section className="bg-red-500/5 border border-red-500/20 p-6 rounded relative overflow-hidden">
                  <div className="relative z-10">
                    <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                       <AlertTriangle size={14} /> Enforcement Action
                    </h4>
                    <p className="text-[10px] text-slate-400 italic mb-4">AI Invariant detected suspicious capital outflow. Propose resource freeze?</p>
                    <button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded text-[10px] tracking-widest uppercase transition-all shadow-lg shadow-red-900/20">Inititalize Freeze Protocol</button>
                  </div>
                  <AlertTriangle size={80} className="absolute -right-8 -bottom-8 opacity-5 text-red-500 rotate-12" />
                </section>
              </div>

              <div className="p-6 border-t border-white/10 bg-[#0a0a0a]">
                <button 
                  onClick={() => setSelectedBandit(null)}
                  className="w-full bg-white/5 border border-white/10 text-slate-400 hover:text-white font-bold py-2 rounded text-[10px] tracking-widest uppercase transition-all"
                >
                  Close Audit Panel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="mt-6 flex gap-4">
        <div className="flex-1 p-4 border border-white/10 rounded bg-white/[0.01] flex items-center gap-4">
          <Radar size={24} className="text-blue-500" />
          <div className="text-[10px] text-slate-500 leading-tight">
            AI monitoring detects extraction attempts in real-time. Exit-Scam protection active for all Adriatic region SMEs.
          </div>
        </div>
        <button className="px-6 py-4 bg-white/5 border border-white/10 rounded text-xs font-bold hover:bg-white/10 transition-colors uppercase tracking-widest">Connect Community Ledger</button>
      </div>
    </div>
  );
};

const DirectDemocracy = () => {
  const [proposals] = useState<Proposal[]>([
    { id: '1', title: 'Abolish parking fees city-wide', description: 'Parking is basic infrastructure, not a profit center. AI analysis: "Parasitic Law detected".', aiWeight: 1.95, votesFor: 1240, votesAgainst: 12, status: 'Voting' },
    { id: '2', title: 'Cannabis Legalization (Health Model)', description: 'Full regulation and education. Replacing black markets with controlled distribution.', aiWeight: 1.80, votesFor: 15402, votesAgainst: 403, status: 'Voting' },
    { id: '3', title: 'Introduce AI Arbitration for Small Disputes', description: 'Lightening the judicial load. Results in 24h based on evidence and logic.', aiWeight: 1.65, votesFor: 800, votesAgainst: 200, status: 'Discussion' },
  ]);

  return (
    <div className="flex-1 flex flex-col animate-in zoom-in-95 duration-500 h-full">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Direct Democracy <span className="text-slate-500">/ Liquid Citizen Voting</span></h2>
          <p className="text-slate-400 text-sm">Your voice is logic. AI weights arguments, not capital.</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded text-xs font-bold shadow-lg shadow-blue-900/40 hover:bg-blue-500 transition-all flex items-center gap-2">
          <Plus size={14} /> NEW INITIATIVE
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto pr-2 pb-6">
        {proposals.map((prop) => (
          <div key={prop.id} className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg group hover:border-blue-500/50 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("px-2 py-0.5 rounded text-[9px] font-bold uppercase border font-mono tracking-tighter", prop.status === 'Voting' ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10" : "border-amber-500/30 text-amber-400 bg-amber-500/10")}>
                {prop.status}
              </div>
              <div className="flex items-center gap-2 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                <span className="text-[9px] font-bold text-slate-500 uppercase font-mono tracking-tighter">AI_WEIGHT</span>
                <span className="text-[10px] font-mono font-bold text-blue-400">{prop.aiWeight}</span>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors uppercase tracking-tight font-display">{prop.title}</h3>
            <p className="text-slate-400 text-xs mb-6 leading-relaxed italic">{prop.description}</p>
            
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-emerald-400 uppercase tracking-widest">{prop.votesFor} SUPPORT</span>
                <span className="text-red-400 uppercase tracking-widest">{prop.votesAgainst} REJECT</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden flex">
                <div 
                  className="bg-emerald-500 h-full transition-all duration-1000 shadow-[0_0_8px_rgba(16,185,129,0.5)]" 
                  style={{ width: `${(prop.votesFor / (prop.votesFor + prop.votesAgainst)) * 100}%` }}
                />
                <div 
                  className="bg-red-500 h-full transition-all duration-1000" 
                  style={{ width: `${(prop.votesAgainst / (prop.votesFor + prop.votesAgainst)) * 100}%` }}
                />
              </div>
            </div>
            
            <div className="flex gap-2 mt-6">
              <button className="flex-1 bg-white/5 hover:bg-emerald-600/20 text-emerald-400 border border-white/10 text-[10px] font-bold py-2 rounded transition-all uppercase tracking-widest">Support Invariant</button>
              <button className="flex-1 bg-white/5 hover:bg-red-600/20 text-red-500 border border-white/10 text-[10px] font-bold py-2 rounded transition-all uppercase tracking-widest">Log Rejection</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const LegalShield = () => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAudit = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await analyzePrompt(`Analyze the following law or situation and tell me if it is a "Parasitic Law" according to Civitas AI principles. If it is, offer a legal shield or petition path. Law/Situation: ${query}`);
      setResponse(res);
    } catch (e) {
      setResponse("AI communication error. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-700 h-full">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Legal Shield <span className="text-slate-500">/ Citizen Defense</span></h2>
          <p className="text-slate-400 text-sm">Your defense against parasitic legislation (Fines, Exploitative Taxes, Usury).</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">Archive Claims</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-6 space-y-6">
        <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg">
          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 italic">Analysis Source // Disputed Provision</label>
          <textarea 
            className="w-full bg-[#050505] border border-white/10 rounded-lg p-6 text-slate-200 text-sm focus:outline-none focus:border-blue-500 transition-all min-h-[120px] mb-6 font-mono leading-relaxed"
            placeholder="e.g. 'I received a parking fine for using local space without paying a 2 EUR fee to a private entity...'"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            onClick={handleAudit}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-lg shadow-blue-900/20"
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ShieldCheck size={16} />
            )}
            INITIATE AI AUDIT
          </button>
        </div>

        {response && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/5 border border-blue-500/30 p-8 rounded-lg group"
          >
            <div className="flex items-center gap-2 mb-6 text-blue-400 font-bold uppercase tracking-widest text-[10px] border-b border-white/10 pb-4 italic">
              <ShieldCheck size={14} />
              Civitas OS // Legal Analysis Result
            </div>
            <div className="markdown-body font-sans text-sm leading-relaxed">
              <ReactMarkdown>
                {response}
              </ReactMarkdown>
            </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 border border-white/10 rounded bg-[#0a0a0a]">
            <h4 className="font-bold text-red-500 mb-3 uppercase text-[10px] tracking-widest italic">Active Petitions</h4>
            <ul className="space-y-2 text-[11px] text-slate-400 font-mono">
              <li className="flex items-center justify-between hover:text-blue-400 transition-colors cursor-pointer border-b border-white/5 pb-2">
                <span>#StopForeclosure_Global</span>
                <ChevronRight size={12} />
              </li>
              <li className="flex items-center justify-between hover:text-blue-400 transition-colors cursor-pointer border-b border-white/5 pb-2">
                <span>#ZeroTax_Global</span>
                <ChevronRight size={12} />
              </li>
            </ul>
          </div>
          <div className="p-6 border border-white/10 rounded bg-[#0a0a0a]">
            <h4 className="font-bold text-green-500 mb-3 uppercase text-[10px] tracking-widest italic">Subsidiarity Directives</h4>
            <p className="text-[10px] text-slate-500 mb-4 italic leading-tight">Lower levels cannot interfere in higher-level decisions unless human rights are violated.</p>
            <button className="text-[9px] font-bold text-blue-400 hover:underline tracking-tighter uppercase font-mono">Download Protocol Draft</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PrivacyGuard = () => {
  return (
    <div className="flex-1 flex flex-col animate-in slide-in-from-right-4 duration-500 h-full">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Privacy Guard <span className="text-slate-500">/ Sovereignty Shield</span></h2>
          <p className="text-slate-400 text-sm">Privacy is a human right. AI has zero visibility into your private life.</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-6 space-y-8">
        <div className="bg-emerald-900/20 border border-emerald-500/30 p-10 rounded-lg relative overflow-hidden group">
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/5 rounded flex items-center justify-center mb-6 backdrop-blur-md border border-white/10">
              <Lock size={24} className="text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-emerald-400 font-display">Encryption Protocol: ACTIVE</h3>
            <p className="text-slate-300 text-sm max-w-lg leading-relaxed italic">
              Your conversations, your home, and your leisure are protected by the Civic-Shield protocol. Civitas AI is architecturally barred from your personal data.
            </p>
            <div className="mt-10 flex gap-4">
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2 rounded text-[10px] tracking-widest uppercase transition-all shadow-lg shadow-emerald-900/40">Rotate Keys</button>
              <button className="bg-white/5 text-slate-400 font-bold px-6 py-2 rounded border border-white/10 text-[10px] tracking-widest uppercase hover:bg-white/10 transition-all">Identity Audit</button>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-1000" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg">
            <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2">Citizen vs. Entity</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              When buying bread or walking in the park – you are a <span className="text-blue-400">CITIZEN</span>. Total anonymity.
              When opening a business or entering politics – you become an <span className="text-red-500">ENTITY</span>. Total financial transparency.
            </p>
          </div>
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg">
            <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2">Digital Footprint</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-mono">
              Civitas OS automatically blocks all parasitic trackers. Your behavioral data is encrypted and remains on your local node.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const UserProfile = () => {
  const [reasonabilityScore, setReasonabilityScore] = useState(1.85);

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500 h-full overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Citizen Profile <span className="text-slate-500">/ Identity Management</span></h2>
          <p className="text-slate-400 text-sm">Managing your weighting factors and subsidiarity nodes.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white/5 border border-white/10 rounded text-xs hover:bg-white/10 transition-colors uppercase font-mono">Audit History</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg md:col-span-2">
            <div className="flex items-center gap-6 mb-8">
              <div className="w-20 h-20 bg-blue-600/20 rounded-full flex items-center justify-center border-2 border-blue-500/50 relative">
                <UserRound size={40} className="text-blue-400" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white font-display">Citizen Protocol: ADRIATIC_01_772</h3>
                <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">Public Key: 0x92f...a12c // Status: VERIFIED</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="border-t border-white/5 pt-6">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1 uppercase tracking-widest italic">AI Reasonability Score</h4>
                    <p className="text-[10px] text-slate-500 italic lowercase leading-tight">Your weight in direct democracy. Increases through logical contributions and verified facts.</p>
                  </div>
                  <div className="text-2xl font-mono text-blue-400 font-bold">{reasonabilityScore.toFixed(2)}</div>
                </div>
                
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden flex mb-6">
                  <div className="bg-blue-600 h-full shadow-[0_0_15px_rgba(37,99,235,0.4)]" style={{ width: `${(reasonabilityScore / 2.0) * 100}%` }} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-white/5 rounded bg-white/[0.01]">
                    <div className="text-[9px] text-slate-500 uppercase font-mono mb-1">Logic Multiplier</div>
                    <div className="text-lg font-mono text-white">x1.24</div>
                  </div>
                  <div className="p-4 border border-white/5 rounded bg-white/[0.01]">
                    <div className="text-[9px] text-slate-500 uppercase font-mono mb-1">Fact-Check Bonus</div>
                    <div className="text-lg font-mono text-white">+0.08</div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 flex justify-end gap-2">
                <button 
                  onClick={() => setReasonabilityScore(prev => Math.min(2.0, prev + 0.01))}
                  className="px-4 py-2 bg-blue-600/10 border border-blue-600/30 text-blue-400 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-blue-600/20 transition-all"
                >
                  Request Reasoning Audit
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
              <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2 flex items-center gap-2">
                <Settings size={14} className="text-slate-500" />
                Subsidiarity Details
              </h4>
              <div className="space-y-4 font-mono text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-500 uppercase">Micro_Level:</span>
                  <span className="text-blue-400 uppercase">BUILDING_W1</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 uppercase">Local_Node:</span>
                  <span className="text-blue-400 uppercase">NEIGHBORHOOD_92</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 uppercase">City_Hex:</span>
                  <span className="text-blue-400 uppercase">METROPOLIS_SEC_01</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 uppercase">Region_OS:</span>
                  <span className="text-blue-400 uppercase">ADRIATIC_UNION</span>
                </div>
                <div className="flex justify-between border-t border-white/5 pt-4">
                  <span className="text-white uppercase font-bold">Autonomy_Rank:</span>
                  <span className="text-emerald-400 uppercase font-bold">SOVEREIGN</span>
                </div>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-6 rounded-lg border-dashed">
              <h4 className="font-bold text-slate-400 mb-2 uppercase text-[10px] tracking-widest italic">Identity Export</h4>
              <p className="text-[9px] text-slate-500 mb-4 leading-tight">Export your sovereign identity metadata to local storage node.</p>
              <button className="w-full bg-white/5 hover:bg-white/10 text-white font-bold py-2 rounded text-[10px] tracking-widest uppercase transition-all border border-white/10">Download ID Bundle</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BankingDividends = () => {
  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-500 h-full overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Citizen Banking <span className="text-slate-500">/ Dividends & Universal Ledger</span></h2>
          <p className="text-slate-400 text-sm">Zero interest, zero fees. AI distributes surplus value directly to you.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-emerald-600 text-white rounded text-xs font-bold shadow-lg shadow-emerald-900/40 hover:bg-emerald-500 transition-all flex items-center gap-2">
            <TrendingUp size={14} /> CLAIM DIVIDEND
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 pb-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg relative overflow-hidden group">
            <div className="relative z-10">
              <div className="text-[10px] text-slate-500 uppercase font-bold mb-4 tracking-widest italic">Universal Basic Income (UBI)</div>
              <div className="text-4xl font-mono text-white mb-2 leading-none">€850.00 <span className="text-sm text-emerald-400">/ Month</span></div>
              <p className="text-[10px] text-slate-400 leading-relaxed italic mb-6">Generated via automation of public services and extra-profit taxes on "Bandit" entities.</p>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-6">
                <div className="bg-emerald-500 h-full w-3/4 shadow-[0_0_10px_rgba(16,185,129,0.3)]"></div>
              </div>
              <button className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded text-[10px] uppercase font-bold tracking-widest hover:bg-white/10">View Distribution Map</button>
            </div>
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Banknote size={80} />
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-lg">
            <h4 className="font-bold text-white mb-6 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2">Active Banking Invariants</h4>
            <div className="space-y-4">
              {[
                { label: 'Merchant Fees', val: '0.00%', status: 'Locked', color: 'text-emerald-400' },
                { label: 'Interest Rate (Credit)', val: '0.00%', status: 'Sovereign', color: 'text-emerald-400' },
                { label: 'Asset Backing', val: 'Real Resource (Energy/Food)', status: 'Verified', color: 'text-blue-400' },
              ].map((inv, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400">{inv.label}</span>
                  <div className="flex items-center gap-3">
                    <span className={inv.color}>{inv.val}</span>
                    <span className="px-1.5 py-0.5 bg-white/5 rounded text-[8px] text-slate-500 uppercase">{inv.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border border-white/10 rounded bg-[#0a0a0a]">
          <h4 className="font-bold text-blue-400 mb-4 uppercase text-[10px] tracking-widest italic">Civic Dividend Forecast</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Energy Surplus', val: '+€42.10' },
              { label: 'Bandit Fines', val: '+€120.45' },
              { label: 'Public Services Efficiency', val: '+€288.00' },
              { label: 'Global Resource Share', val: '+€399.45' },
            ].map((stat, i) => (
              <div key={i} className="p-3 border border-white/5 rounded bg-white/[0.01]">
                <div className="text-[9px] text-slate-500 uppercase font-mono mb-1">{stat.label}</div>
                <div className="text-sm font-mono text-white">{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PeaceJustice = () => {
  const [isReporting, setIsReporting] = useState(false);
  const [reportData, setReportData] = useState({ type: '', location: '', evidence: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitReport = () => {
    // Simulate encryption and submission to the decentralized node
    setSubmitted(true);
    setTimeout(() => {
      setIsReporting(false);
      setSubmitted(false);
      setReportData({ type: '', location: '', evidence: '' });
    }, 3000);
  };

  return (
    <div className="flex-1 flex flex-col animate-in fade-in duration-700 h-full overflow-hidden">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-3xl font-light text-white">Peace & Global Justice <span className="text-slate-500">/ Anti-War & Justice</span></h2>
          <p className="text-slate-400 text-sm">No armies, no wars. AI monitors resources and prevents conflict before it ignites.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsReporting(true)}
            className="px-4 py-2 bg-red-600/10 border border-red-500/30 text-red-500 rounded text-xs font-bold hover:bg-red-600/20 transition-all flex items-center gap-2"
          >
            <AlertOctagon size={14} /> REPORT WAR CRIME
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isReporting && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          >
            <div className="bg-[#0a0a0a] border border-red-500/30 p-8 rounded-lg w-full max-w-lg shadow-2xl relative">
              <button 
                onClick={() => setIsReporting(false)}
                className="absolute top-4 right-4 text-slate-500 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-6 text-red-500">
                <AlertOctagon size={24} />
                <h3 className="text-xl font-bold uppercase tracking-tight font-display">Anonymous War Crime Log</h3>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <ShieldCheck size={32} />
                  </div>
                  <h4 className="text-white font-bold">REPORT ENCRYPTED & SUBMITTED</h4>
                  <p className="text-xs text-slate-500 italic">Your identity is shielded. The report has been broadcasted to all justice nodes.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-mono italic">Violation Type</label>
                    <select 
                      className="w-full bg-[#050505] border border-white/10 rounded px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-red-500"
                      value={reportData.type}
                      onChange={(e) => setReportData({...reportData, type: e.target.value})}
                    >
                      <option value="">Select type...</option>
                      <option value="WEAPONRY_TRANSIT">Illegal weaponry transit</option>
                      <option value="MILITARY_FORMATION">Paramilitary formation</option>
                      <option value="RESOURCE_THEFT">Violent resource siphoning</option>
                      <option value="HUMAN_RIGHTS_ABUSE">Human rights violation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-mono italic">Geographical Node</label>
                    <input 
                      type="text"
                      placeholder="e.g. Adriatic_Sector_G2..."
                      className="w-full bg-[#050505] border border-white/10 rounded px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-red-500 font-mono"
                      value={reportData.location}
                      onChange={(e) => setReportData({...reportData, location: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1.5 font-mono italic">Evidence Hash / Description</label>
                    <textarea 
                      placeholder="Link to evidence or detailed description of the violation..."
                      className="w-full bg-[#050505] border border-white/10 rounded px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-red-500 font-mono min-h-[100px]"
                      value={reportData.evidence}
                      onChange={(e) => setReportData({...reportData, evidence: e.target.value})}
                    />
                  </div>

                  <div className="pt-4">
                    <button 
                      onClick={handleSubmitReport}
                      disabled={!reportData.type || !reportData.location}
                      className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded text-xs tracking-widest uppercase transition-all shadow-lg shadow-red-900/40 disabled:opacity-30"
                    >
                      ENCRYPT & BROADCAST REPORT
                    </button>
                    <p className="text-[9px] text-slate-600 mt-4 text-center italic">
                      Zero-Army Protocol: Reports are cryptographically verified by independent citizen nodes.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 overflow-y-auto pr-2 pb-6 space-y-6">
        <div className="p-8 bg-red-950/20 border border-red-900/30 rounded-lg relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-red-400 mb-2 font-display">Conflict Monitoring: ACTIVE</h3>
            <p className="text-xs text-slate-400 leading-relaxed italic mb-6 max-w-2xl">
              Civitas AI automatically monitors the flow of metals, chemicals, and capital used for military purposes.
              Any attempt to arm beyond local civil defense is immediately suspended via economic blockades.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded">
                <span className="text-[10px] font-mono text-red-400">WEAPONRY_TRANSIT: 0 DETECTED</span>
              </div>
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded">
                <span className="text-[10px] font-mono text-emerald-400">DIPLOMACY_FLOW: 100% STABLE</span>
              </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Bird size={100} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg md:col-span-2">
            <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2">Active Justice Audits</h4>
            <div className="space-y-3">
              {[
                { title: 'Resource Siphoning - Balkan Sector', status: 'Inquiry', risk: 'High' },
                { title: 'Human Rights Protocol Audit - District 4', status: 'Cleared', risk: 'Low' },
                { title: 'Automated Diplomacy Check - Adriatic Border', status: 'Verified', risk: 'None' },
              ].map((audit, i) => (
                <div key={i} className="flex justify-between items-center p-3 hover:bg-white/[0.02] rounded border border-white/5 transition-all cursor-pointer">
                  <div className="flex items-center gap-3">
                    <Scale size={14} className="text-slate-500" />
                    <span className="text-xs text-slate-300 font-mono italic">{audit.title}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[9px] uppercase font-bold text-blue-400">{audit.status}</span>
                    <span className={cn(
                      "text-[9px] font-bold px-1.5 py-0.5 rounded",
                      audit.risk === 'High' ? "bg-red-500/10 text-red-500" : "bg-emerald-500/10 text-emerald-500"
                    )}>{audit.risk}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-white/10 p-6 rounded-lg">
            <h4 className="font-bold text-white mb-4 uppercase text-[10px] tracking-widest italic border-b border-white/5 pb-2">Report a Violation</h4>
            <div className="space-y-4">
              <p className="text-[10px] text-slate-500 italic">Report any attempt at violence, coercion, or the formation of paramilitary groups.</p>
              <button className="w-full flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-red-600/10 hover:text-red-500 transition-all text-[10px] font-bold py-2 rounded uppercase tracking-widest font-mono">
                <FileText size={12} /> Submit Anonymous Log
              </button>
              <div className="p-3 bg-blue-900/10 border border-blue-900/20 rounded">
                <h5 className="text-[9px] font-bold text-blue-400 uppercase mb-1">Zero-Army Protocol</h5>
                <p className="text-[8px] text-slate-500 leading-tight">All armies are replaced by decentralized civil safety nodes with AI arbitration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="w-full h-screen bg-[#050505] text-slate-200 font-sans flex flex-col overflow-hidden select-none">
      {/* TOP NAVIGATION BAR */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-[#0a0a0a] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-sm flex items-center justify-center font-bold text-white shadow-lg shadow-blue-900/20 cursor-pointer hover:bg-blue-500 transition-colors" onClick={() => setView('dashboard')}>C</div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight leading-none uppercase text-white">Civitas AI</h1>
            <span className="text-[10px] text-blue-400 font-mono tracking-widest uppercase italic font-bold">Global Direct Democracy OS</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[11px] font-bold text-green-500 uppercase tracking-tighter">CITIZEN PRIVACY: ENCRYPTED</span>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-500 uppercase tracking-widest leading-none mb-1">Subsidiarity Level</div>
            <div className="text-xs font-mono text-white leading-none">REGION: ADRIATIC_01</div>
          </div>
        </div>

        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 bg-white/5 border border-white/10 rounded-lg md:hidden hover:bg-white/10"
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* MAIN INTERFACE */}
      <main className="flex-1 flex overflow-hidden relative">
        {/* Sidebar */}
        <div className={cn(
          "fixed inset-y-0 left-0 z-40 transition-transform duration-300 md:relative md:translate-x-0 outline-none h-full",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <Sidebar currentView={view} setView={(v) => { setView(v); if (window.innerWidth < 768) setIsSidebarOpen(false); }} />
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col p-6 overflow-hidden min-h-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              className="flex-1 flex flex-col min-h-0"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              {view === 'dashboard' && <Dashboard />}
              {view === 'radar' && <EconomicRadar />}
              {view === 'democracy' && <DirectDemocracy />}
              {view === 'shield' && <LegalShield />}
              {view === 'privacy' && <PrivacyGuard />}
              {view === 'profile' && <UserProfile />}
              {view === 'banking' && <BankingDividends />}
              {view === 'peace' && <PeaceJustice />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Backdrop for mobile */}
        {isSidebarOpen && window.innerWidth < 768 && (
          <div 
            className="fixed inset-0 bg-black/50 z-30" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </main>

      {/* FOOTER STATUS BAR */}
      <footer className="h-10 border-t border-white/10 bg-[#080808] px-6 flex items-center justify-between text-[10px] font-mono shrink-0">
        <div className="flex gap-6 items-center">
          <span className="text-slate-500 flex items-center gap-1.5"><span className="text-blue-500">●</span> AI_REASONABILITY: <span className="text-white">2.0</span></span>
          <span className="text-slate-500 flex items-center gap-1.5"><span className="text-green-500">●</span> CANNABIS_REFORM: <span className="text-green-500">Legalized_Active</span></span>
          <div className="h-4 w-px bg-white/10 mx-2" />
          <div className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors cursor-pointer group">
            <span className="text-blue-400 uppercase tracking-tighter font-bold">Global Translation Node:</span>
            <div className="flex gap-1 overflow-hidden max-w-[200px] xl:max-w-none">
              {['EN', 'ZH', 'ES', 'HI', 'AR', 'BN', 'PT', 'RU', 'JA', 'FR', 'DE', 'HR', 'IT', 'TR', 'VI', 'KO'].map(lang => (
                <span key={lang} className={cn("px-1 border border-white/5 rounded text-[8px]", lang === 'EN' ? "bg-blue-600/20 text-blue-400 border-blue-600/30" : "opacity-40 group-hover:opacity-100 transition-opacity")}>
                  {lang}
                </span>
              ))}
              <span className="opacity-40">+180 others</span>
            </div>
          </div>
        </div>
        <div className="hidden lg:block text-slate-500 tracking-tight">
          PRIVACY SHIELD ACTIVE // ZERO TRANSPARENCY FOR CITIZENS // TOTAL TRANSPARENCY FOR POWER
        </div>
      </footer>
    </div>
  );
}
