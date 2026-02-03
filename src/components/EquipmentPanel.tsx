import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Import corrigido: caminho relativo (ajuste se necessário)
import { items as aiItems } from '../game/aiContent';
import type { Item } from '../game/aiContent';

interface EquippedItems {
  head?: Item;
  chest?: Item;
  legs?: Item;
  weapon?: Item;
  offhand?: Item;
}

const EquipmentPanel: React.FC = () => {
  const [equippedItems, setEquippedItems] = useState<EquippedItems>({
    weapon: aiItems.find(item => item.id === 'espada_espiritual_basica'),
    chest: aiItems.find(item => item.id === 'armadura_investigador'),
  });

  const [showInventory, setShowInventory] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<keyof EquippedItems | null>(null);

  const equipmentSlots: { key: keyof EquippedItems; label: string; icon: string }[] = [
    { key: 'head', label: 'Cabeça', icon: '🧢' },
    { key: 'chest', label: 'Peito', icon: '🦺' },
    { key: 'legs', label: 'Pernas', icon: '👖' },
    { key: 'weapon', label: 'Arma', icon: '⚔️' },
    { key: 'offhand', label: 'Mão Secundária', icon: '🛡️' },
  ];

  const getRarityColor = (rarity: string) => {
    const colors = {
      common: 'border-gray-400 bg-gray-800',
      uncommon: 'border-green-400 bg-green-800',
      rare: 'border-blue-400 bg-blue-800',
      epic: 'border-purple-400 bg-purple-800',
      legendary: 'border-yellow-400 bg-yellow-800',
    };
    return colors[rarity as keyof typeof colors] || colors.common;
  };

  const calculateTotalStats = () => {
    const baseStats = {
      health: 100,
      mana: 50,
      strength: 10,
      agility: 10,
      intelligence: 10,
      luck: 5,
    };

    Object.values(equippedItems).forEach(item => {
      if (item?.stats) {
        Object.entries(item.stats).forEach(([stat, value]) => {
          if (stat in baseStats) {
            (baseStats as any)[stat] += value;
          }
        });
      }
    });

    return baseStats;
  };

  const unequipItem = (slot: keyof EquippedItems) => {
    setEquippedItems(prev => ({
      ...prev,
      [slot]: undefined,
    }));
  };

  const equipItem = (item: Item) => {
    if (selectedSlot) {
      setEquippedItems(prev => ({
        ...prev,
        [selectedSlot]: item,
      }));
      setSelectedSlot(null);
      setShowInventory(false);
    }
  };

  const totalStats = calculateTotalStats();

  return (
    <motion.div
      className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 p-6 rounded-lg shadow-2xl border-2 border-purple-400 max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ boxShadow: '0 0 20px rgba(147, 51, 234, 0.5)' }}
    >
      <h2 className="text-2xl font-bold text-purple-100 mb-6 text-center">Equipamento Espiritual</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Equipment Slots */}
        <div>
          <h3 className="text-lg font-semibold text-purple-200 mb-4">Equipamentos</h3>
          <div className="grid grid-cols-1 gap-3">
            {equipmentSlots.map((slot) => (
              <motion.div
                key={slot.key}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                  equippedItems[slot.key]
                    ? getRarityColor(equippedItems[slot.key]!.rarity)
                    : 'border-gray-600 bg-gray-800'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedSlot(slot.key);
                  setShowInventory(true);
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{slot.icon}</span>
                    <div>
                      <div className="text-sm font-medium text-purple-100">{slot.label}</div>
                      {equippedItems[slot.key] ? (
                        <div className="text-xs text-purple-200">
                          {equippedItems[slot.key]!.name}
                        </div>
                      ) : (
                        <div className="text-xs text-gray-400">Vazio</div>
                      )}
                    </div>
                  </div>
                  {equippedItems[slot.key] && (
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation();
                        unequipItem(slot.key);
                      }}
                      className="px-2 py-1 bg-red-600 hover:bg-red-700 text-white text-xs rounded transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Remover
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats Display */}
        <div>
          <h3 className="text-lg font-semibold text-purple-200 mb-4">Estatísticas Totais</h3>
          <div className="bg-purple-800 p-4 rounded-lg border border-purple-500">
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(totalStats).map(([stat, value]) => (
                <motion.div
                  key={stat}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: Object.keys(totalStats).indexOf(stat) * 0.1 }}
                >
                  <div className="text-sm text-purple-200 capitalize mb-1">{stat}</div>
                  <div className="text-xl font-bold text-purple-100">{value}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Equipment Stats Breakdown */}
          <div className="mt-4">
            <h4 className="text-md font-semibold text-purple-200 mb-2">Bônus de Equipamentos</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {Object.entries(equippedItems).map(([slot, item]) => {
                if (!item) return null;
                return (
                  <motion.div
                    key={slot}
                    className="bg-purple-700 p-2 rounded border border-purple-400"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="text-sm font-medium text-purple-100 capitalize">
                      {slot}: +{Object.entries(item.stats || {}).map(([stat, value]) => `${stat} ${value}`).join(', ')}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Modal */}
      {showInventory && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-purple-800 p-6 rounded-lg border-2 border-purple-400 max-w-2xl w-full max-h-96 overflow-y-auto"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-purple-100">
                Inventário - {selectedSlot && equipmentSlots.find(s => s.key === selectedSlot)?.label}
              </h3>
              <button
                onClick={() => setShowInventory(false)}
                className="text-purple-300 hover:text-purple-100 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {aiItems
                .filter(item => !selectedSlot || item.type === 'weapon' || item.type === 'armor' || item.type === 'misc')
                .map((item) => (
                  <motion.div
                    key={item.id}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 ${getRarityColor(item.rarity)}`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => equipItem(item)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-purple-100">{item.name}</div>
                        <div className="text-sm text-purple-200 capitalize">{item.type} - {item.rarity}</div>
                        <div className="text-xs text-purple-300 mt-1">{item.description}</div>
                        {item.stats && (
                          <div className="text-xs text-green-300 mt-1">
                            Stats: {Object.entries(item.stats).map(([stat, value]) => `${stat} +${value}`).join(', ')}
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <div className={`px-2 py-1 rounded text-xs font-bold ${
                          item.rarity === 'legendary' ? 'bg-yellow-600 text-yellow-100' :
                          item.rarity === 'epic' ? 'bg-purple-600 text-purple-100' :
                          item.rarity === 'rare' ? 'bg-blue-600 text-blue-100' :
                          item.rarity === 'uncommon' ? 'bg-green-600 text-green-100' :
                          'bg-gray-600 text-gray-100'
                        }`}>
                          {item.rarity.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EquipmentPanel;