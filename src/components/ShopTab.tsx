import { motion } from 'framer-motion';

interface Item {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'consumable' | 'misc';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  quantity: number;
  stats?: { [key: string]: number };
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
  stats: { health: number; maxHealth: number; mana: number; maxMana: number; strength: number; agility: number; intelligence: number; luck: number; };
  inventory: Item[];
  quests: any[];
  exploration_log: any[];
}

interface ShopTabProps {
  player: Player;
  setPlayer: (player: Player) => void;
  addNotification: (message: string) => void;
}

const shopItems: (Item & { price: number })[] = [
  { id: 'shop_mana_potion', name: 'Poção de Mana', type: 'consumable', rarity: 'common', quantity: 1, stats: { mana: 20 }, price: 10 },
  { id: 'shop_health_potion', name: 'Poção de Vida', type: 'consumable', rarity: 'common', quantity: 1, stats: { health: 30 }, price: 15 },
  { id: 'shop_spirit_sword', name: 'Espada Espiritual', type: 'weapon', rarity: 'common', quantity: 1, stats: { strength: 5 }, price: 50 },
  { id: 'shop_mystic_robe', name: 'Túnica Mística', type: 'armor', rarity: 'uncommon', quantity: 1, stats: { intelligence: 7 }, price: 80 },
  { id: 'shop_shadow_dagger', name: 'Adaga das Sombras', type: 'weapon', rarity: 'rare', quantity: 1, stats: { agility: 10 }, price: 150 },
];

const ShopTab: React.FC<ShopTabProps> = ({ player, setPlayer, addNotification }) => {
  const buyItem = (item: Item & { price: number }) => {
    if (player.gold < item.price) {
      addNotification('Ouro insuficiente!');
      return;
    }
    const newItem = { ...item, id: Date.now().toString() };
    delete (newItem as any).price;
    setPlayer({
      ...player,
      gold: player.gold - item.price,
      inventory: [...player.inventory, newItem],
    });
    addNotification(`Comprou ${item.name}!`);
  };

  const sellItem = (itemId: string) => {
    const item = player.inventory.find(i => i.id === itemId);
    if (!item) return;
    const sellPrice = Math.floor((item.rarity === 'common' ? 5 : item.rarity === 'uncommon' ? 10 : item.rarity === 'rare' ? 25 : item.rarity === 'epic' ? 50 : 100) / 2);
    const updatedInventory = player.inventory.filter(i => i.id !== itemId);
    setPlayer({
      ...player,
      gold: player.gold + sellPrice,
      inventory: updatedInventory,
    });
    addNotification(`Vendeu ${item.name} por ${sellPrice} ouro!`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-4 bg-deep-purple/95 backdrop-blur-md p-4 rounded-lg border border-neon-purple/50 overflow-y-auto max-h-full"
    >
      <h2 className="text-xl font-bold text-neon-purple mb-4 text-center">Loja do Genkai - Mestre Espiritual</h2>
      <p className="text-light-purple text-sm mb-4 text-center italic">"Treine duro, ou vá embora!" - Genkai</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-accent-green mb-2">Itens à Venda</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {shopItems.map((item) => (
              <div key={item.id} className="bg-dark-purple p-3 rounded border border-light-purple/30">
                <p className="text-neon-purple font-medium text-sm">{item.name}</p>
                <p className="text-light-purple text-xs">Tipo: {item.type} | Raridade: {item.rarity}</p>
                <p className="text-accent-green text-xs">Preço: {item.price} ouro</p>
                <button 
                  onClick={() => buyItem(item)}
                  disabled={player.gold < item.price}
                  className="mt-1 px-3 py-1 bg-neon-purple text-dark-purple text-xs rounded disabled:opacity-50"
                >
                  Comprar
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-accent-green mb-2">Vender Itens</h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {player.inventory.filter(i => i.type !== 'consumable' || i.quantity > 0).map((item) => (
              <div key={item.id} className="bg-dark-purple p-3 rounded border border-light-purple/30">
                <p className="text-neon-purple font-medium text-sm">{item.name} (x{item.quantity})</p>
                <p className="text-light-purple text-xs">Tipo: {item.type} | Raridade: {item.rarity}</p>
                <p className="text-accent-green text-xs">Preço de venda: {Math.floor((item.rarity === 'common' ? 5 : item.rarity === 'uncommon' ? 10 : item.rarity === 'rare' ? 25 : item.rarity === 'epic' ? 50 : 100) / 2)} ouro</p>
                <button 
                  onClick={() => sellItem(item.id)}
                  className="mt-1 px-3 py-1 bg-red-600 text-white text-xs rounded"
                >
                  Vender
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ShopTab;