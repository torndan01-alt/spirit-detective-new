import Phaser from 'phaser';
import { useEffect, useRef } from 'react';

interface PhaserGameProps {
  player: any;
}

const PhaserGame = ({ player }: PhaserGameProps) => {
  const gameRef = useRef<HTMLDivElement>(null);
  const phaserGame = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: gameRef.current.clientWidth,
      height: gameRef.current.clientHeight,
      parent: gameRef.current,
      backgroundColor: '#1A0033',
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: {
        preload: function () {
          // Textura roxa para partículas
          const g = this.add.graphics();
          g.fillStyle(0xDDA0DD, 1);
          g.fillCircle(8, 8, 8);
          g.generateTexture('purple-particle', 16, 16);

          // Sprites placeholders (baixe esses de itch.io ou use Midjourney)
          this.load.image('hunter', 'https://labs.phaser.io/assets/sprites/phaser-dude.png'); // Placeholder para caçador anime
          this.load.image('yokai', 'https://labs.phaser.io/assets/sprites/mushroom2.png'); // Placeholder para yokai
        },
        create: function () {
          // Névoa urbana roxa (partículas de fundo)
          const _fogEmitter = this.add.particles(0, 0, 'purple-particle', {
            speed: { min: 10, max: 50 },
            angle: { min: 0, max: 360 },
            scale: { start: 2, end: 0.5 },
            alpha: { start: 0.2, end: 0 },
            lifespan: 5000,
            blendMode: 'ADD',
            frequency: 200,
            tint: 0x4B0082,
            x: { min: 0, max: this.scale.width },
            y: { min: 0, max: this.scale.height },
          });

          // HUD - Player Health Bar
          const _playerHealthBarBg = this.add.rectangle(20, 20, 200, 20, 0x333333).setOrigin(0);
          const playerHealthBar = this.add.rectangle(20, 20, 200 * (player.stats.health / player.stats.maxHealth), 20, 0x00FF00).setOrigin(0);
          const _playerHealthText = this.add.text(20, 20, `HP: ${player.stats.health}/${player.stats.maxHealth}`, { fontSize: '16px', color: '#FFFFFF' }).setOrigin(0);

          // HUD - Player Mana Bar
          const _playerManaBarBg = this.add.rectangle(20, 50, 200, 20, 0x333333).setOrigin(0);
          const _playerManaBar = this.add.rectangle(20, 50, 200 * (player.stats.mana / player.stats.maxMana), 20, 0x0000FF).setOrigin(0);
          const _playerManaText = this.add.text(20, 50, `MP: ${player.stats.mana}/${player.stats.maxMana}`, { fontSize: '16px', color: '#FFFFFF' }).setOrigin(0);

          // Enemy Health Bar
          let enemyHealth = 100;
          const maxEnemyHealth = 100;
          const _enemyHealthBarBg = this.add.rectangle(this.scale.width - 220, 20, 200, 20, 0x333333).setOrigin(0);
          const enemyHealthBar = this.add.rectangle(this.scale.width - 220, 20, 200, 20, 0xFF0000).setOrigin(0);
          const _enemyHealthText = this.add.text(this.scale.width - 220, 20, `Enemy HP: ${enemyHealth}/${maxEnemyHealth}`, { fontSize: '16px', color: '#FFFFFF' }).setOrigin(0);

          // Flavor text
          const flavorText = this.add.text(
            this.scale.width / 2,
            this.scale.height / 2 - 100,
            `Bem-vindo, ${player.name}!`,
            { fontFamily: 'Orbitron', fontSize: '24px', color: '#DDA0DD', align: 'center' }
          ).setOrigin(0.5);

          // Sprite do caçador anime
          const hunter = this.add.sprite(this.scale.width / 3, this.scale.height / 2 + 100, 'hunter').setScale(3);

          // Sprite do yokai
          const yokai = this.add.sprite(this.scale.width / 3 * 2, this.scale.height / 2 + 100, 'yokai').setScale(3);

          // Simulação de combate (auto-loop 3s/step)
          const combatEmitter = this.add.particles(0, 0, 'purple-particle', {
            speed: 200,
            lifespan: 500,
            blendMode: 'ADD',
            scale: { start: 1, end: 0 },
            emitting: false
          });

          let combatActive = false;

          this.time.addEvent({ delay: 3000, callback: () => {
            if (!combatActive) {
              combatActive = true;
              flavorText.setText('Combate iniciado! Auto-atacando...');
            }

            // Player attack
            const damage = 10 + Math.floor(Math.random() * 10);
            enemyHealth = Math.max(0, enemyHealth - damage);
            enemyHealthBar.width = 200 * (enemyHealth / maxEnemyHealth);
            _enemyHealthText.setText(`Enemy HP: ${enemyHealth}/${maxEnemyHealth}`);

            // Animate attack
            this.tweens.add({
              targets: hunter,
              x: yokai.x - 100,
              duration: 500,
              yoyo: true
            });

            combatEmitter.emitParticle(20, yokai.x, yokai.y);

            flavorText.setText(`Você atacou! Causou ${damage} dano.`);

            if (enemyHealth <= 0) {
              flavorText.setText('Inimigo derrotado! +20 XP');
              combatActive = false;
              enemyHealth = 100;
              enemyHealthBar.width = 200;
              _enemyHealthText.setText(`Enemy HP: ${enemyHealth}/${maxEnemyHealth}`);
            } else {
              // Enemy counterattack occasionally
              if (Math.random() < 0.3) {
                const enemyDamage = 5 + Math.floor(Math.random() * 5);
                // Note: In real implementation, update player health via props or callback
                flavorText.setText(flavorText.text + `\nInimigo contra-atacou! ${enemyDamage} dano.`);
              }
            }
          }, repeat: -1 });

          // Botão de avançar fase
          const advanceBtn = this.add.text(this.scale.width / 2, this.scale.height - 80, 'Avançar Fase', {
            fontFamily: 'Orbitron', fontSize: '28px', color: '#00FFAA', backgroundColor: '#2E003E'
          }).setPadding(15).setOrigin(0.5).setInteractive();

          this.tweens.add({
            targets: advanceBtn,
            scale: { from: 1, to: 1.05 },
            duration: 800,
            yoyo: true,
            loop: -1
          });

          advanceBtn.on('pointerdown', () => {
            // Transição fade para nova fase
            this.cameras.main.fadeOut(500, 0, 0, 0, (_camera: any, progress: number) => {
              if (progress === 1) {
                flavorText.setText('Fase avançada! Hora da tarde...');
                this.cameras.main.fadeIn(500, 0, 0, 0);
              }
            });
          });
        },
        update: function () {
          // Animações contínuas (ex: pulsação de stats)
        },
      },
    };

    phaserGame.current = new Phaser.Game(config);

    return () => {
      phaserGame.current?.destroy(true);
    };
  }, [player]);

  return <div ref={gameRef} className="h-full w-full" />;
};

export default PhaserGame;