import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface ExplorationLog {
  id: string;
  timestamp: string;
  event: string;
  type: 'encounter' | 'loot' | 'quest' | 'combat';
}

interface ExploreTabProps {
  explorationLog: ExplorationLog[];
  isExploring: boolean;
  onToggleExplore: () => void;
}

export default function ExploreTab({ explorationLog, isExploring, onToggleExplore }: ExploreTabProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-4 bg-deep-purple/95 backdrop-blur-md p-4 rounded-lg border border-neon-purple/50 overflow-y-auto max-h-full"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-neon-purple">Exploração no Reikei</h2>
        <button
          onClick={onToggleExplore}
          className={`px-3 py-1 rounded text-sm font-medium ${isExploring ? 'bg-red-600 text-white' : 'bg-neon-purple text-dark-purple'}`}
        >
          {isExploring ? 'Parar' : 'Explorar'}
        </button>
      </div>
      <div className="space-y-2">
        {explorationLog.length === 0 ? (
          <p className="text-light-purple/70 text-center">Nenhum evento ainda. Inicie a exploração!</p>
        ) : (
          explorationLog.slice(-15).reverse().map((log) => (
            <div key={log.id} className="text-xs text-light-purple bg-dark-purple/50 p-2 rounded">
              <span className="text-neon-purple">[{new Date(log.timestamp).toLocaleTimeString()}]</span> {log.event}
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}