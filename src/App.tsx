import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@supabase/supabase-js';
import ExploreTab from './components/ExploreTab';
import QuestsTab from './components/QuestsTab';
import InventoryTab from './components/InventoryTab';
import ShopTab from './components/ShopTab';
import LoreTab from './components/LoreTab';
import CharacterSheet from './components/CharacterSheet';
import BattleScreen from './components/BattleScreen';
import EquipmentPanel from './components/EquipmentPanel';
import { events, skills, bosses, quests as aiQuests } from './game/aiContent';

const supabase = createClient(
  'https://kvjpugejkvibjpkpiuco.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt2anB1Z2Vqa3ZpYmpwa3BpdWNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzAxMjMxMTIsImV4cCI6MjA4NTY5OTExMn0.RlTD5UncW-5ilfstd2j0P8nKqetzPEflOmKItridkKI'
);

// Import items from aiContent
import { items as aiItems } from './game/aiContent';

// RPG Types
interface Item {
  id: string;
  name: string;
  description: string;
  type: 'weapon' | 'armor' | 'consumable' | 'misc' | 'special';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  quantity: number;
  stats?: { [key: string]: number };
}

interface Skill {
  id: string;
  name: string;
  description: string;
  damage: number;
  manaCost: number;
  type: 'attack' | 'heal' | 'buff' | 'debuff';
  cooldown: number;
}

interface Stat {
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  strength: number;
  agility: number;
  intelligence: number;
  luck: number;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  progress: number;
  required: number;
  completed: boolean;
  reward: { xp: number; items?: Item[] };
}

interface ExplorationLog {
  id: string;
  timestamp: string;
  event: string;
  type: 'encounter' | 'loot' | 'quest' | 'combat';
}

interface EquippedItems {
  weapon: Item | null;
  armor: Item | null;
  accessory1: Item | null;
  accessory2: Item | null;
  accessory3: Item | null;
}

interface Player {
  id: string;
  user_id: string;
  name: string;
  gender: 'male' | 'female';
  level: number;
  xp: number;
  karma: number;
  gold: number;
  statPoints: number;
  stats: Stat;
  inventory: Item[];
  quests: Quest[];
  exploration_log: ExplorationLog[];
  equippedItems: EquippedItems;
  skills: Skill[];
}

function App() {
  const [view, setView] = useState<'login' | 'signup' | 'main'>('login');
  const [activeTab, setActiveTab] = useState<'explore' | 'quests' | 'inventory' | 'shop' | 'lore' | 'character' | 'battle' | 'equipment'>('explore');
  const [_session, setSession] = useState<any>(null);
  const [player, setPlayer] = useState<Player | null>(null);
  const [isExploring, setIsExploring] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [currentEnemy, setCurrentEnemy] = useState<any>(null); // For battle

  // Helper function to get XP needed for next level
  const getXpForNextLevel = (level: number) => level * 100;

  // Add notification
  const addNotification = (message: string) => {
    setNotifications(prev => [...prev, message]);
    setTimeout(() => setNotifications(prev => prev.slice(1)), 3000);
  };

  // Exploration logic with AI content
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isExploring && player) {
      interval = setInterval(() => {
        generateExplorationEvent();
      }, 5000); // Every 5 seconds for demo
    }
    return () => clearInterval(interval);
  }, [isExploring, player]);

  const generateExplorationEvent = () => {
    if (!player) return;

    const randomEvent = events[Math.floor(Math.random() * events.length)];

    const newLog: ExplorationLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      event: randomEvent.description,
      type: randomEvent.type as 'encounter' | 'loot' | 'quest' | 'combat',
    };

    let updatedQuests = player.quests;
    let updatedInventory = player.inventory;
    let updatedXp = player.xp + randomEvent.xpReward;
    let updatedLevel = player.level;
    let updatedStatPoints = player.statPoints;
    let updatedKarma = player.karma + randomEvent.karmaChange;

    if (randomEvent.type === 'loot' && randomEvent.itemReward) {
      const lootItem = { ...randomEvent.itemReward, id: Date.now().toString() };
      updatedInventory = [...player.inventory, lootItem];
    } else if (randomEvent.type === 'loot') {
      // Random item drop
      const randomItem = aiItems[Math.floor(Math.random() * aiItems.length)];
      const lootItem = { ...randomItem, id: Date.now().toString(), quantity: 1 };
      updatedInventory = [...player.inventory, lootItem];
    }

    if (randomEvent.type === 'combat') {
      // Start battle
      const enemy = bosses[Math.floor(Math.random() * bosses.length)]; // Or random enemy
      setCurrentEnemy(enemy);
      setActiveTab('battle');
    }

    // Check for completed quests
    updatedQuests = updatedQuests.map(q => {
      if (q.progress >= q.required && !q.completed) {
        updatedXp += q.reward.xp;
        if (q.reward.items) {
          updatedInventory = [...updatedInventory, ...q.reward.items.map(item => ({ ...item, id: Date.now().toString() + Math.random() }))];
        }
        addNotification(`Missão completa: ${q.title}!`);
        return { ...q, completed: true };
      }
      return q;
    });

    // Level up check
    const xpForNext = getXpForNextLevel(updatedLevel);
    while (updatedXp >= xpForNext) {
      updatedXp -= xpForNext;
      updatedLevel += 1;
      updatedStatPoints += 5;
      addNotification(`Parabéns! Você subiu para o nível ${updatedLevel}!`);
    }

    const updatedPlayer = {
      ...player,
      karma: updatedKarma,
      xp: updatedXp,
      level: updatedLevel,
      statPoints: updatedStatPoints,
      quests: updatedQuests,
      inventory: updatedInventory,
      exploration_log: [...player.exploration_log, newLog],
    };

    setPlayer(updatedPlayer);
    addNotification(randomEvent.description);
  };

  const toggleExplore = () => {
    setIsExploring(!isExploring);
  };

  const useItem = (itemId: string) => {
    if (!player) return;
    const item = player.inventory.find(i => i.id === itemId);
    if (!item || item.type !== 'consumable') return;
    const updatedStats = { ...player.stats };
    if (item.stats) {
      Object.keys(item.stats).forEach(key => {
        if (key in updatedStats) {
          (updatedStats as any)[key] = Math.min((updatedStats as any)[key] + item.stats![key], (updatedStats as any)[`max${key.charAt(0).toUpperCase() + key.slice(1)}`] || Infinity);
        }
      });
    }
    const updatedInventory = player.inventory.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i).filter(i => i.quantity > 0);
    const updatedQuests = player.quests.map(q => q.id === '4' ? { ...q, progress: q.progress + 1 } : q);
    setPlayer({
      ...player,
      stats: updatedStats,
      inventory: updatedInventory,
      quests: updatedQuests,
    });
    addNotification(`Usou ${item.name}!`);
  };

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) loadPlayer(session.user.id);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) loadPlayer(session.user.id);
      else {
        setPlayer(null);
        setView('login');
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const loadPlayer = async (userId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('players')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error) {
      console.error('Erro ao carregar player:', error);
      setErrorMsg('Erro ao carregar perfil.');
    } else if (data) {
      setPlayer(data);
      setView('main');
    } else {
      setView('signup');
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    setLoading(true);
    setErrorMsg(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) setErrorMsg(error.message);
    setLoading(false);
  };

  const handleSignup = async () => {
    setLoading(true);
    setErrorMsg(null);

    if (!name || !gender) {
      setErrorMsg('Preencha nome e gênero!');
      setLoading(false);
      return;
    }

    const { data: { user }, error: signUpError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signUpError) {
      setErrorMsg(signUpError.message);
      setLoading(false);
      return;
    }

    if (!user) {
      setErrorMsg('Erro ao criar usuário.');
      setLoading(false);
      return;
    }

    const { error: playerError } = await supabase.from('players').insert({
      user_id: user.id,
      name,
      gender,
      level: 1,
      xp: 0,
      karma: 0,
      gold: 100,
      statPoints: 0,
      stats: {
        health: 100,
        maxHealth: 100,
        mana: 50,
        maxMana: 50,
        strength: 10,
        agility: 10,
        intelligence: 10,
        luck: 5,
      },
      inventory: [],
      quests: aiQuests.slice(0, 5), // Use AI quests
      exploration_log: [],
      equippedItems: {
        weapon: null,
        armor: null,
        accessory1: null,
        accessory2: null,
        accessory3: null,
      },
      skills: skills.slice(0, 3), // Start with basic skills
    });

    if (playerError) {
      setErrorMsg(playerError.message);
    } else {
      loadPlayer(user.id);
    }

    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setPlayer(null);
    setView('login');
  };

  // Login Screen
  if (view === 'login') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="neon-card max-w-md w-full">
          <h1 className="text-3xl font-bold text-neon-purple text-center mb-6">Spirit Detective</h1>

          {errorMsg && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-red-900/50 rounded-lg text-red-200 text-center">
              {errorMsg}
            </motion.div>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 bg-deep-purple border border-light-purple/50 rounded text-light-purple placeholder-gray-400 focus:outline-none focus:border-neon-purple"
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 bg-deep-purple border border-light-purple/50 rounded text-light-purple placeholder-gray-400 focus:outline-none focus:border-neon-purple"
          />

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogin}
            disabled={loading}
            className="neon-btn w-full text-dark-purple font-bold"
          >
            {loading ? 'Entrando...' : 'Entrar'}
          </motion.button>

          <p className="text-center mt-4 text-light-purple/80">
            Ainda não tem conta?{' '}
            <button onClick={() => setView('signup')} className="text-accent-green hover:underline">
              Cadastre-se
            </button>
          </p>
        </div>
      </motion.div>
    );
  }

  // Signup Screen
  if (view === 'signup') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center p-4"
      >
        <div className="neon-card max-w-md w-full">
          <h1 className="text-3xl font-bold text-neon-purple text-center mb-6">Criar Detetive</h1>

          {errorMsg && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-red-900/50 rounded-lg text-red-200 text-center">
              {errorMsg}
            </motion.div>
          )}

          <input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 mb-4 bg-deep-purple border border-light-purple/50 rounded text-light-purple placeholder-gray-400 focus:outline-none focus:border-neon-purple"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 bg-deep-purple border border-light-purple/50 rounded text-light-purple placeholder-gray-400 focus:outline-none focus:border-neon-purple"
          />

          <input
            type="password"
            placeholder="Senha (mín. 6 chars)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-4 bg-deep-purple border border-light-purple/50 rounded text-light-purple placeholder-gray-400 focus:outline-none focus:border-neon-purple"
          />

          <div className="flex justify-center gap-4 mb-6">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => setGender('male')}
              className={`px-6 py-3 rounded-lg ${gender === 'male' ? 'bg-neon-purple text-dark-purple' : 'bg-deep-purple text-light-purple'}`}
            >
              Masculino
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              onClick={() => setGender('female')}
              className={`px-6 py-3 rounded-lg ${gender === 'female' ? 'bg-neon-purple text-dark-purple' : 'bg-deep-purple text-light-purple'}`}
            >
              Feminino
            </motion.button>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSignup}
            disabled={loading}
            className="neon-btn w-full text-dark-purple font-bold"
          >
            {loading ? 'Criando...' : 'Criar Conta'}
          </motion.button>

          <p className="text-center mt-4 text-light-purple/80">
            Já tem conta? <button onClick={() => setView('login')} className="text-accent-green hover:underline">Entrar</button>
          </p>
        </div>
      </motion.div>
    );
  }

  // Tela Principal Premium
  if (view === 'main' && player) {
    const xpProgress = (player.xp / getXpForNextLevel(player.level)) * 100;
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex flex-col"
        style={{ backgroundImage: 'url(https://via.placeholder.com/1920x1080/1a0033/ffffff?text=Spirit+Detective+BG)', backgroundSize: 'cover' }}
      >
        {/* Notifications */}
        <AnimatePresence>
          {notifications.map((notif, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-4 right-4 bg-neon-purple text-dark-purple p-3 rounded-lg shadow-neon-glow z-50"
            >
              {notif}
            </motion.div>
          ))}
        </AnimatePresence>
        {/* Header Premium */}
        <header className="bg-deep-purple/80 backdrop-blur-md border-b border-neon-purple/30 p-4 shadow-neon-glow">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-3xl font-bold text-neon-purple">Spirit Detective</h1>
            <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-light-purple text-xl">E aí, {player.name}!</p>
              <p className="text-neon-purple text-sm">Nível {player.level} | Karma {player.karma} | Ouro {player.gold}</p>
              <p className="text-light-purple text-sm">Vida: {player.stats.health}/{player.stats.maxHealth}</p>
              <p className="text-light-purple text-sm">Mana: {player.stats.mana}/{player.stats.maxMana}</p>
              <p className="text-accent-green text-sm">Pontos de Stat: {player.statPoints}</p>
            </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                onClick={handleLogout}
                className="px-4 py-2 bg-deep-purple hover:bg-red-900/50 text-light-purple rounded-lg transition"
              >
                Sair
              </motion.button>
            </div>
          </div>
        </header>

        {/* Progress Bar XP Neon */}
        <div className="max-w-4xl mx-auto mt-6 px-4">
          <div className="bg-deep-purple rounded-full h-3 overflow-hidden shadow-neon-glow">
            <motion.div 
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-neon-purple to-light-purple"
            />
          </div>
          <p className="text-center text-sm text-light-purple mt-2">XP: {player.xp} / {getXpForNextLevel(player.level)}</p>
        </div>

        {/* Área principal */}
        <main className="flex-1 relative overflow-hidden" style={{ backgroundImage: 'url(https://via.placeholder.com/1920x1080/1a0033/ffffff?text=Yu+Yu+Hakusho+Spirit+World)', backgroundSize: 'cover' }}>
          {activeTab === 'explore' && <ExploreTab explorationLog={player.exploration_log} isExploring={isExploring} onToggleExplore={toggleExplore} />}
          {activeTab === 'quests' && <QuestsTab quests={player.quests} />}
          {activeTab === 'inventory' && <InventoryTab inventory={player.inventory} onUseItem={useItem} />}
          {activeTab === 'shop' && <ShopTab player={player} setPlayer={setPlayer} addNotification={addNotification} />}
          {activeTab === 'lore' && <LoreTab />}
          {activeTab === 'character' && player && (
            <CharacterSheet
              player={{
                name: player.name,
                gender: player.gender,
                level: player.level,
                xp: player.xp,
                karma: player.karma,
                gold: player.gold,
                statPoints: player.statPoints,
                stats: player.stats,
              }}
              setPlayer={updated => setPlayer(prev => prev ? { ...prev, ...updated, stats: updated.stats, statPoints: updated.statPoints } : prev)}
            />
          )}
          {activeTab === 'battle' && player && currentEnemy && (
            <BattleScreen
              player={player}
              setPlayer={setPlayer}
              enemy={currentEnemy}
              onBattleEnd={() => { setCurrentEnemy(null); setActiveTab('explore'); }}
            />
          )}
          {activeTab === 'equipment' && player && (
            <EquipmentPanel
              player={player}
              setPlayer={setPlayer}
            />
          )}
        </main>

        {/* Tabs Delicadas */}
        <footer className="bg-deep-purple/90 border-t border-neon-purple/30 p-2">
          <div className="max-w-7xl mx-auto flex justify-center gap-2 flex-wrap">
            {['Explorar 🔍', 'Quests 📜', 'Inventário 🎒', 'Loja 🛒', 'Lore 📖', 'Personagem 👤', 'Batalha ⚔️', 'Equipamento 🛡️'].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05, boxShadow: '0 0 15px #DDA0DD60' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.split(' ')[0].toLowerCase() as any)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${activeTab === tab.split(' ')[0].toLowerCase() ? 'bg-neon-purple text-dark-purple shadow-neon-hover' : 'bg-dark-purple text-light-purple hover:bg-neon-purple/30'}`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </footer>
      </motion.div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center text-2xl text-neon-purple">
      Carregando detetive espiritual...
    </div>
  );
}

export default App;