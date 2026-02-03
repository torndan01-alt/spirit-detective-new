import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Skill {
  id: string;
  name: string;
  description: string;
  costMana: number;
  damage?: number;
  healing?: number;
  effect: string;
  level: number;
  cooldown: number;
}

interface Enemy {
  id: string;
  name: string;
  health: number;
  maxHealth: number;
  portraitUrl: string;
  skills: string[];
}

interface PlayerStats {
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
}

interface DamageNumber {
  id: number;
  value: number;
  type: 'damage' | 'healing';
  x: number;
  y: number;
}


interface BattleScreenProps {
  player: any;
  setPlayer: (player: any) => void;
  enemy: Enemy;
  onBattleEnd: () => void;
}

const BattleScreen: React.FC<BattleScreenProps> = ({ player, setPlayer, enemy: initialEnemy, onBattleEnd }) => {
  const [playerStats, setPlayerStats] = useState<PlayerStats>({
    health: player.stats.health,
    maxHealth: player.stats.maxHealth,
    mana: player.stats.mana,
    maxMana: player.stats.maxMana,
  });

  const [enemy, setEnemy] = useState<Enemy>(initialEnemy);

  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [damageNumbers, setDamageNumbers] = useState<DamageNumber[]>([]);
  const [battleLog, setBattleLog] = useState<string[]>(['Batalha começou!']);
  const [isBattleActive, setIsBattleActive] = useState(true);

  const skills: Skill[] = [
    {
      id: 'soco_basico',
      name: 'Soco Espiritual',
      description: 'Ataque básico imbuído com poder espiritual.',
      costMana: 10,
      damage: 15,
      effect: 'Ataque direto',
      level: 1,
      cooldown: 2,
    },
    {
      id: 'disparo_energia',
      name: 'Disparo de Energia',
      description: 'Dispara projétil de energia espiritual.',
      costMana: 25,
      damage: 25,
      effect: 'Ataque à distância',
      level: 3,
      cooldown: 5,
    },
    {
      id: 'cura_rapida',
      name: 'Cura Rápida',
      description: 'Cura ferimentos moderados instantaneamente.',
      costMana: 40,
      healing: 50,
      effect: 'Cura imediata',
      level: 4,
      cooldown: 10,
    },
    {
      id: 'ataque_berserk',
      name: 'Ataque Berserk',
      description: 'Investida desenfreada que causa dano extremo.',
      costMana: 50,
      damage: 60,
      effect: 'Dano alto, defesa reduzida',
      level: 5,
      cooldown: 15,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  const damageNumberVariants = {
    initial: { opacity: 1, y: 0, scale: 1 },
    animate: { opacity: 0, y: -50, scale: 1.2, transition: { duration: 1 } },
  };

  const addDamageNumber = (value: number, type: 'damage' | 'healing', x: number, y: number) => {
    const newDamage: DamageNumber = {
      id: Date.now(),
      value,
      type,
      x,
      y,
    };
    setDamageNumbers(prev => [...prev, newDamage]);
    setTimeout(() => {
      setDamageNumbers(prev => prev.filter(d => d.id !== newDamage.id));
    }, 1000);
  };

  const useSkill = (skill: Skill) => {
    if (!isPlayerTurn || playerStats.mana < skill.costMana) return;

    setPlayerStats(prev => ({
      ...prev,
      mana: Math.max(0, prev.mana - skill.costMana),
    }));

    if (skill.damage) {
      const damage = skill.damage;
      setEnemy(prev => ({
        ...prev,
        health: Math.max(0, prev.health - damage),
      }));
      addDamageNumber(damage, 'damage', 300, 200);
      setBattleLog(prev => [...prev, `Você usou ${skill.name} e causou ${damage} de dano!`]);
    }

    if (skill.healing) {
      const healing = skill.healing;
      setPlayerStats(prev => ({
        ...prev,
        health: Math.min(prev.maxHealth, prev.health + healing),
      }));
      addDamageNumber(healing, 'healing', 100, 300);
      setBattleLog(prev => [...prev, `Você usou ${skill.name} e recuperou ${healing} de vida!`]);
    }

    setTimeout(() => {
      if (enemy.health - (skill.damage || 0) <= 0) {
        setBattleLog(prev => [...prev, 'Você venceu a batalha!']);
        setIsBattleActive(false);
        setTimeout(() => {
          setPlayer((prev: any) => prev ? { ...prev, stats: { ...prev.stats, health: playerStats.health, mana: playerStats.mana } } : prev);
          onBattleEnd();
        }, 1500);
        return;
      }

      setIsPlayerTurn(false);
      setTimeout(() => {
        const enemyDamage = 20 + Math.floor(Math.random() * 15);
        setPlayerStats(prev => ({
          ...prev,
          health: Math.max(0, prev.health - enemyDamage),
        }));
        addDamageNumber(enemyDamage, 'damage', 100, 300);
        setBattleLog(prev => [...prev, `${enemy.name} atacou e causou ${enemyDamage} de dano!`]);

        if (playerStats.health - enemyDamage <= 0) {
          setBattleLog(prev => [...prev, 'Você foi derrotado...']);
          setIsBattleActive(false);
          setTimeout(() => {
            onBattleEnd();
          }, 1500);
        } else {
          setIsPlayerTurn(true);
        }
      }, 1500);
    }, 1000);
  };

  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-4 flex flex-col items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="relative w-full max-w-4xl bg-purple-800 rounded-lg p-6 shadow-2xl border-2 border-purple-400">
        <div className="flex justify-center mb-8">
          <motion.div
            className="text-center"
            animate={enemy.health <= 0 ? { scale: [1, 1.2, 0], opacity: [1, 1, 0] } : {}}
            transition={{ duration: 1 }}
          >
            <motion.img
              src={enemy.portraitUrl}
              alt={enemy.name}
              className="w-48 h-64 rounded-lg border-2 border-purple-300 shadow-lg mx-auto mb-4"
              animate={isPlayerTurn ? {} : { x: [-10, 10, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            />
            <h3 className="text-2xl font-bold text-purple-100 mb-2">{enemy.name}</h3>

            <div className="w-64 mx-auto">
              <div className="flex justify-between text-sm text-purple-200 mb-1">
                <span>HP</span>
                <span>{enemy.health}/{enemy.maxHealth}</span>
              </div>
              <div className="w-full bg-red-700 rounded-full h-4 overflow-hidden">
                <motion.div
                  className="bg-red-500 h-full rounded-full"
                  style={{ width: `${(enemy.health / enemy.maxHealth) * 100}%` }}
                  animate={{ width: `${(enemy.health / enemy.maxHealth) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <div className="flex justify-between text-sm text-purple-200 mb-1">
              <span>HP</span>
              <span>{playerStats.health}/{playerStats.maxHealth}</span>
            </div>
            <div className="w-full bg-red-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-red-500 h-full rounded-full"
                style={{ width: `${(playerStats.health / playerStats.maxHealth) * 100}%` }}
                animate={{ width: `${(playerStats.health / playerStats.maxHealth) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-purple-200 mb-1">
              <span>MP</span>
              <span>{playerStats.mana}/{playerStats.maxMana}</span>
            </div>
            <div className="w-full bg-blue-700 rounded-full h-4 overflow-hidden">
              <motion.div
                className="bg-blue-500 h-full rounded-full"
                style={{ width: `${(playerStats.mana / playerStats.maxMana) * 100}%` }}
                animate={{ width: `${(playerStats.mana / playerStats.maxMana) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>
        </div>

        <div className="text-center mb-6">
          <motion.div
            className={`inline-block px-6 py-2 rounded-full text-lg font-bold ${
              isPlayerTurn ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
            }`}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {isPlayerTurn ? 'Sua Vez!' : 'Vez do Inimigo...'}
          </motion.div>
        </div>

        {isPlayerTurn && isBattleActive && (
          <div className="grid grid-cols-2 gap-4 mb-6">
            {skills.map((skill) => (
              <motion.button
                key={skill.id}
                onClick={() => useSkill(skill)}
                disabled={playerStats.mana < skill.costMana}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  playerStats.mana >= skill.costMana
                    ? 'bg-purple-700 border-purple-400 text-purple-100 hover:bg-purple-600 hover:scale-105'
                    : 'bg-gray-700 border-gray-500 text-gray-400 cursor-not-allowed'
                }`}
                whileHover={playerStats.mana >= skill.costMana ? { scale: 1.05 } : {}}
                whileTap={playerStats.mana >= skill.costMana ? { scale: 0.95 } : {}}
              >
                <div className="font-bold text-sm mb-1">{skill.name}</div>
                <div className="text-xs opacity-80">{skill.description}</div>
                <div className="text-xs mt-1">MP: {skill.costMana}</div>
                {skill.damage && <div className="text-xs">Dano: {skill.damage}</div>}
                {skill.healing && <div className="text-xs">Cura: {skill.healing}</div>}
              </motion.button>
            ))}
          </div>
        )}

        <div className="bg-purple-900 p-4 rounded-lg border border-purple-500 max-h-32 overflow-y-auto">
          <h4 className="text-purple-200 font-bold mb-2">Log de Batalha:</h4>
          <div className="space-y-1">
            {battleLog.slice(-5).map((log, index) => (
              <motion.div
                key={index}
                className="text-sm text-purple-100"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {log}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {damageNumbers.map((damage) => (
          <motion.div
            key={damage.id}
            className={`absolute text-2xl font-bold pointer-events-none ${
              damage.type === 'damage' ? 'text-red-400' : 'text-green-400'
            }`}
            style={{ left: damage.x, top: damage.y }}
            variants={damageNumberVariants}
            initial="initial"
            animate="animate"
          >
            {damage.type === 'damage' ? '-' : '+'}{damage.value}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default BattleScreen;