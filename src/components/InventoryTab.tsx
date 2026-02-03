import { motion } from 'framer-motion';

interface Item {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'consumable' | 'misc';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  quantity: number;
  stats?: { [key: string]: number };
}

interface InventoryTabProps {
  inventory: Item[];
  onUseItem: (itemId: string) => void;
}

export default function InventoryTab({ inventory, onUseItem }: InventoryTabProps) {
  const rarityColors = {
    common: 'text-gray-400',
    uncommon: 'text-green-400',
    rare: 'text-blue-400',
    epic: 'text-purple-400',
    legendary: 'text-yellow-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-4 bg-deep-purple/95 backdrop-blur-md p-4 rounded-lg border border-neon-purple/50 overflow-y-auto max-h-full"
    >
      <h2 className="text-xl font-bold text-neon-purple mb-4 text-center">Inventário Espiritual</h2>
      <div className="space-y-2">
        {inventory.length === 0 ? (
          <p className="text-light-purple/70 text-center">Inventário vazio. Vá explorar!</p>
        ) : (
          inventory.map((item) => (
            <div key={item.id} className="bg-dark-purple p-3 rounded border border-light-purple/30">
              <h3 className={`font-medium text-sm ${rarityColors[item.rarity]}`}>{item.name} (x{item.quantity})</h3>
              <p className="text-light-purple text-xs">Tipo: {item.type} | Raridade: {item.rarity}</p>
              {item.stats && (
                <p className="text-light-purple text-xs">Stats: {Object.entries(item.stats).map(([k, v]) => `${k}+${v}`).join(', ')}</p>
              )}
              {item.type === 'consumable' && (
                <button
                  onClick={() => onUseItem(item.id)}
                  className="mt-1 px-3 py-1 bg-accent-green text-dark-purple text-xs rounded"
                >
                  Usar
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}