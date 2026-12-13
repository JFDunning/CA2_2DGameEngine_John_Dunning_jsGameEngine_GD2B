const Images = {
  player: new Image(),
  enemy: new Image(),
  collectible: new Image(),
  tile: new Image(),
  enemyProjectile: new Image(),
  checkpoint: new Image(),
};

const AudioFiles = {
  shoot: new Audio('./resources/Audio/laser.mp3'),
  collect: new Audio('./resources/audio/pickup.mp3'), 
};

Images.player.src = './resources/images/player/The_Knight.png';
Images.tile.src = './resources/images/ground/GrassCliffMid.png';
Images.enemy.src = './resources/images/enemy/The_Red_Knight.png'; 
Images.enemyProjectile.src = './resources/images/enemy/Dagger.png';
Images.collectible.src = "./resources/images/collectible/Red_Crystal.png";
Images.checkpoint.src = "./resources/images/checkpoint/Flag.png";
export { Images, AudioFiles };
