import { motion } from 'framer-motion';

interface Quest {
  id: string;
  title: string;
  description: string;
  progress: number;
  required: number;
  completed: boolean;
  reward: { xp: number; items?: any[] };
}

interface QuestsTabProps {
  quests: Quest[];
}

export default function QuestsTab({ quests }: QuestsTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-4 bg-deep-purple/95 backdrop-blur-md p-4 rounded-lg border border-neon-purple/50 overflow-y-auto max-h-full"
    >
      <h2 className="text-xl font-bold text-neon-purple mb-4 text-center">Missões Espirituais</h2>
      <div className="space-y-3">
        {quests.length === 0 ? (
          <p className="text-light-purple/70 text-center">Nenhuma missão ativa. Vá explorar!</p>
        ) : (
          quests.map((quest) => (
            <div key={quest.id} className="bg-dark-purple p-3 rounded border border-light-purple/30">
              <h3 className={`font-medium text-sm ${quest.completed ? 'text-accent-green' : 'text-neon-purple'}`}>{quest.title}</h3>
              <p className="text-light-purple text-xs mb-2">{quest.description}</p>
              <div className="w-full bg-deep-purple rounded-full h-1 mb-1">
                <div
                  className="bg-neon-purple h-1 rounded-full"
                  style={{ width: `${(quest.progress / quest.required) * 100}%` }}
                />
              </div>
              <p className="text-xs text-light-purple">
                {quest.progress}/{quest.required}
                {quest.completed && <span className="text-accent-green ml-1">✓</span>}
              </p>
              <p className="text-xs text-light-purple">Recompensa: {quest.reward.xp} XP</p>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}