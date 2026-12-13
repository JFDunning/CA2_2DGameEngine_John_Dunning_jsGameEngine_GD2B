let knightRun = [];
for(let i = 0; i < 9; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Run/Run ("+ (i+1)+").png";
    knightRun.push(img);
}

let knightIdle = [];
for(let i = 0; i < 11; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Idle/Idle ("+ (i+1)+").png";
    knightIdle.push(img);
}

let knightJump = [];
for (let i = 0;i < 10; i++) {
    let img = new Image();
    img.src = "./resources/images/player/Jump/Jump ("+ (i+1)+").png";
    knightJump.push(img);
}
export {knightRun, knightIdle, knightJump};
