import { motion } from 'framer-motion';

export default function LoreTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-4 bg-deep-purple/95 backdrop-blur-md p-4 rounded-lg border border-neon-purple/50 overflow-y-auto max-h-full"
    >
      <h2 className="text-xl font-bold text-neon-purple mb-4 text-center">Lore do Mundo Espiritual - Yu Yu Hakusho Style</h2>
      <div className="text-light-purple text-sm space-y-3 leading-relaxed">
        <p>
          <strong>Yusuke Urameshi:</strong> O delinquente que virou detetive espiritual depois de morrer duas vezes. Você é como ele: preguiçoso, mas com um coração de ouro (ou seria de energia espiritual?).
        </p>
        <p>
          <strong>Kuwabara:</strong> O brutamontes com espada de espírito. Sempre caindo em rios ou brigando por honra. "Ei, você roubou meu lanche espiritual!"
        </p>
        <p>
          <strong>Kurama:</strong> O rapaz elegante com poderes de plantas. Ele te ensina que até uma flor pode ser letal. "Vamos tomar chá enquanto eu te hipnotizo com minhas raízes."
        </p>
        <p>
          <strong>Hiei:</strong> O demônio de fogo das trevas. Aparece do nada, diz frases dramáticas e some. "Humano fraco, prepare-se para o inferno... ou só para uma conversa?"
        </p>
        <p>
          <strong>Koenma:</strong> O bebê chefe do submundo. Sempre atrasado com papéis. "Se você morrer de novo, eu te mato!" Ele administra o karma e os torneios espirituais.
        </p>
        <p>
          <strong>Genkai:</strong> A velha mestra. Treina jovens com socos e lições duras. "Treine duro, ou vá embora!" Ela vende itens raros na sua cabana.
        </p>
        <p>
          <strong>Yokai e Espíritos:</strong> Criaturas malucas do outro mundo. Alguns querem conversar, outros querem lutar. Um yokai pode ser um fantasma preguiçoso pedindo ajuda para encontrar seu tênis perdido.
        </p>
        <p>
          <strong>Torneios e Missões:</strong> Compita em torneios espirituais, derrote chefes como Toguro ou Sakyo. Colete itens lendários e aumente seu poder espiritual.
        </p>
        <p className="italic text-accent-green">
          Lembre-se: no mundo espiritual, até um simples passeio pode virar uma batalha épica. Boa sorte, detetive!
        </p>
      </div>
    </motion.div>
  );
}