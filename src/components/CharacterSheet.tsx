import React from 'react';
import { motion } from 'framer-motion';

type Stat = {
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  strength: number;
  agility: number;
  intelligence: number;
  luck: number;
};

type Player = {
  name: string;
  gender: 'male' | 'female';
  level: number;
  xp: number;
  karma: number;
  gold: number;
  statPoints: number;
  stats: Stat;
};

interface CharacterSheetProps {
  player: Player;
  setPlayer: React.Dispatch<React.SetStateAction<Player>>;
}

const CharacterSheet: React.FC<CharacterSheetProps> = ({ player, setPlayer }) => {
  const getXpForNextLevel = (level: number) => level * 100;
  const xpProgress = (player.xp / getXpForNextLevel(player.level)) * 100;

  const allocateStatPoint = (stat: keyof Stat) => {
    if (player.statPoints > 0) {
      const updatedStats = { ...player.stats };
      updatedStats[stat] += 1;
      setPlayer((prev) => ({
        ...prev,
        stats: updatedStats,
        statPoints: prev.statPoints - 1,
      }));
    }
  };

  return (
    <motion.div
      className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-6 rounded-lg shadow-2xl border-2 border-purple-400 max-w-4xl mx-auto"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={{ boxShadow: '0 0 20px rgba(147, 51, 234, 0.5)' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Perfil do Personagem */}
        <div className="text-center">
          <div className="w-32 h-40 mx-auto mb-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg border-2 border-purple-300 shadow-lg flex items-center justify-center">
            <span className="text-4xl">{player.gender === 'male' ? '👨' : '👩'}</span>
          </div>
          <h2 className="text-2xl font-bold text-purple-100 mb-2">{player.name}</h2>
          <p className="text-lg text-purple-200">Nível {player.level}</p>
          <p className="text-sm text-purple-300">Karma: {player.karma}</p>
          <p className="text-sm text-yellow-400">Ouro: {player.gold}</p>
        </div>

        {/* Barra de XP */}
        <div className="md:col-span-2">
          <div className="flex justify-between text-sm text-purple-200 mb-1">
            <span>XP</span>
            <span>
              {player.xp} / {getXpForNextLevel(player.level)}
            </span>
          </div>
          <div className="w-full bg-purple-700 rounded-full h-4 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-purple-400 to-pink-400 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Atributos */}
        <div className="md:col-span-2">
          <h3 className="text-xl font-bold text-purple-100 mb-4">Atributos</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(player.stats).map(([stat, value]) => (
              <div
                key={stat}
                className="bg-purple-800 p-4 rounded-lg border border-purple-500 text-center"
              >
                <div className="text-sm text-purple-200 capitalize mb-2">{stat}</div>
                <div className="text-2xl font-bold text-purple-100">{value}</div>

                {player.statPoints > 0 && (
                  <button
                    onClick={() => allocateStatPoint(stat as keyof Stat)}
                    className="mt-2 px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs rounded transition-colors"
                  >
                    +1
                  </button>
                )}
              </div>
            ))}
          </div>

          {player.statPoints > 0 && (
            <p className="text-center text-purple-300 mt-6 font-medium">
              Pontos de atributo disponíveis: <span className="text-purple-100">{player.statPoints}</span>
            </p>
          )}
        </div>

        {/* Barras de Vida e Mana */}
        <div className="md:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Vida */}
            <div>
              <div className="flex justify-between text-sm text-purple-200 mb-1">
                <span>Vida</span>
                <span>
                  {player.stats.health} / {player.stats.maxHealth}
                </span>
              </div>
              <div className="w-full bg-red-900/50 rounded-full h-3 overflow-hidden border border-red-700/50">
                <motion.div
                  className="bg-red-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(player.stats.health / player.stats.maxHealth) * 100}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Mana */}
            <div>
              <div className="flex justify-between text-sm text-purple-200 mb-1">
                <span>Mana</span>
                <span>
                  {player.stats.mana} / {player.stats.maxMana}
                </span>
              </div>
              <div className="w-full bg-blue-900/50 rounded-full h-3 overflow-hidden border border-blue-700/50">
                <motion.div
                  className="bg-blue-500 h-full rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(player.stats.mana / player.stats.maxMana) * 100}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CharacterSheet;