// AI-Generated Content for Spirit Detective RPG
export interface Item {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'consumable' | 'misc' | 'special';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  stats?: { [key: string]: number };
  description: string;
}

export interface Skill {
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

export interface Boss {
  id: string;
  name: string;
  title: string;
  health: number;
  mana: number;
  stats: { [key: string]: number };
  skills: string[];
  loot: string[];
  description: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'bounty' | 'collection' | 'survival' | 'boss';
  objectives: string[];
  reward: { xp: number; gold: number; items?: string[] };
  difficulty: 'easy' | 'normal' | 'hard' | 'legendary';
}

export const aiEvents = [
  { event: "Um espírito preguiçoso aparece oferecendo doces misteriosos. Cheiro suspeito...", type: "loot" as const, karmaChange: -2, xpGain: 15 },
  { event: "Encontras Botan pilotando um carro espectral a alta velocidade. Desvias por pouco!", type: "encounter" as const, karmaChange: 0, xpGain: 20 },
  { event: "Um demônio fraco tenta intimidar-te. Falhas miseravelmente e desiste.", type: "combat" as const, karmaChange: 1, xpGain: 30, questUpdate: "1" },
  { event: "Koenma aparece dando ordens confusas enquanto tira do nariz uma mota.", type: "quest" as const, karmaChange: 0, questUpdate: "2", xpGain: 50 },
  { event: "Encontras uma árvore mágica com frutos brilhantes. Colhes alguns.", type: "loot" as const, karmaChange: 0, xpGain: 10 },
  { event: "Uma ilusão de Kurama. Consegues escape? Duvidoso...", type: "boss" as const, karmaChange: 3, xpGain: 200 },
  { event: "Yusuke corre no teu rumo. Algo persegue-o. MUITO rápido!", type: "boss" as const, karmaChange: -1, xpGain: 180 },
  { event: "Watarai oferece um exercício de meditação. Adormeces em 30 segundos.", type: "encounter" as const, karmaChange: 2, xpGain: 5 },
  { event: "Encontras dinheiro caído na rua do mundo dos espíritos. Sorte!", type: "loot" as const, karmaChange: 1, xpGain: 0 },
  { event: "Um demónio oferece-te um negócio suspeito. Muito suspeito.", type: "encounter" as const, karmaChange: -3, xpGain: 25 },
  { event: "Hiei vê-te e pergunta se sabes lutar. Sua aura é aterradora.", type: "quest" as const, karmaChange: 0, questUpdate: "2", xpGain: 100 },
  { event: "Um espírito devolve-te a tua carteira perdida. Humanidade restaurada!", type: "encounter" as const, karmaChange: 4, xpGain: 15 },
  { event: "Encontras uma sala com 100 demônios fracos. Que desperdício de tempo...", type: "combat" as const, karmaChange: 0, xpGain: 120 },
  { event: "Kuwabara tenta um ataque de arma de espírito. Falha e parte árvores ao acaso.", type: "encounter" as const, karmaChange: -1, xpGain: 30 },
  { event: "Encontras uma caverna mágica com artefatos antigos.", type: "loot" as const, karmaChange: 1, xpGain: 40 },
  { event: "Um Youko Kurama verdadeiro surge. Elegância pura. E ameaçador.", type: "boss" as const, karmaChange: 2, xpGain: 250 },
  { event: "Sensui passa por ti como se fosses invisível. Frio intenso.", type: "encounter" as const, karmaChange: -2, xpGain: 50 },
  { event: "Encontras um jornal com notícias do mundo humano. Confuso, continuas.", type: "loot" as const, karmaChange: 0, xpGain: 5 },
  { event: "Uma batalha entre demônios começa. Corres para a segurança.", type: "combat" as const, karmaChange: 0, xpGain: 80 },
  { event: "Toguro ri demasiado alto. Seus músculos crescem mais ainda.", type: "boss" as const, karmaChange: -1, xpGain: 220 },
];

export const aiItems: Item[] = [
  { id: "espada_espiritual_basica", name: "Espada Espiritual Comum", type: "weapon", rarity: "common", stats: { strength: 3, damage: 5 }, description: "Uma espada material imbuída com energia leve. Adequada para iniciantes." },
  { id: "revolver_yusuke", name: "Revólver de Espírito", type: "weapon", rarity: "rare", stats: { strength: 7, intelligence: 5, damage: 12 }, description: "Arma energética que dispara poder do mundo espírito." },
  { id: "chicote_kurama", name: "Chicote de Vinha Púrpura", type: "weapon", rarity: "epic", stats: { strength: 6, intelligence: 8, damage: 15, agility: 2 }, description: "Chicote vivo feito de vinhas demoníacas. Elegância e morte combinadas." },
  { id: "machado_kuwabara", name: "Machado de Espírito Azul", type: "weapon", rarity: "rare", stats: { strength: 10, damage: 14 }, description: "Arma de espírito pesada. Requer muita força para empunhar." },
  { id: "katana_hiei", name: "Espada de Chama Negra", type: "weapon", rarity: "legendary", stats: { strength: 8, damage: 20, intelligence: 7 }, description: "Lâmina envolvida em chamas demoníacas. Fria e letal." },
  { id: "pocao_cura_total", name: "Poção de Cura Total", type: "consumable", rarity: "epic", stats: { health: 200, mana: 150 }, description: "Elixir lendário que restaura tudo de uma vez." },
  { id: "cristal_poder", name: "Cristal de Poder", type: "misc", rarity: "epic", stats: { intelligence: 12, mana: 100 }, description: "Cristal que irradia poder puro. Quente ao toque." },
  { id: "pedra_almas", name: "Pedra das Almas", type: "special", rarity: "legendary", stats: { intelligence: 20, mana: 200, strength: 10 }, description: "Artefato supremo que contém essência de almas." },
];

export const aiSkills: Skill[] = [
  { id: "soco_basico", name: "Soco Espiritual", description: "Ataque básico imbuído com poder espiritual.", costMana: 10, damage: 15, effect: "Ataque direto", level: 1, cooldown: 2 },
  { id: "disparo_energia", name: "Disparo de Energia", description: "Dispara projétil de energia espiritual. Alcance médio.", costMana: 25, damage: 25, effect: "Ataque à distância", level: 3, cooldown: 5 },
  { id: "cura_rapida", name: "Cura Rápida", description: "Cura ferimentos moderados instantaneamente.", costMana: 40, healing: 50, effect: "Cura imediata", level: 4, cooldown: 10 },
  { id: "ataque_berserk", name: "Ataque Berserk", description: "Investida desenfreada que causa dano extremo.", costMana: 50, damage: 60, effect: "Dano alto, defesa reduzida", level: 5, cooldown: 15 },
];

export const aiBosses: Boss[] = [
  {
    id: "sensui", name: "Sensui", title: "Investigador das Trevas", health: 500, mana: 350,
    stats: { strength: 18, agility: 15, intelligence: 20, luck: 8 },
    skills: ["ataque_berserk", "disparo_energia"], loot: ["pedra_almas"],
    description: "Investigador espiritual corrompido. Nega a luz."
  },
  {
    id: "toguro", name: "Toguro", title: "Musculatura Suprema", health: 600, mana: 200,
    stats: { strength: 25, agility: 8, intelligence: 10, luck: 3 },
    skills: ["ataque_berserk", "soco_basico"], loot: ["machado_kuwabara"],
    description: "Demônio pura força. Inteligência limitada, poder ilimitado."
  },
];

export const aiQuests: Quest[] = [
  {
    id: "investigation_koenma", title: "Investigação de Koenma",
    description: "Demônios invadem o mundo humano sem permissão. Investiga.",
    type: "bounty", objectives: ["Encontra 5 demônios", "Derrota-os"],
    reward: { xp: 200, gold: 500 }, difficulty: "normal"
  },
  {
    id: "tesouro_ancestral", title: "Busca do Tesouro Ancestral",
    description: "Tesouro escondido em ruína antiga. Coleciona itens.",
    type: "collection", objectives: ["Encontra 3 itens raros"],
    reward: { xp: 300, gold: 800 }, difficulty: "hard"
  },
];