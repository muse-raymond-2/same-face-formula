const fs = require("node:fs");
const entry = `FACE LOCK verbatim:Mara28 oval,square jaw;wide-set almond eyes gap=1eye,upturned,straight low brows;narrow straight nose,round tip;full lower lip,flat cupid bow,mouth1.4x nose;olive skin,pores,freckles,mole L cheek;black centre-part,low hairline.
STYLE/LIGHT:cinematic 3D realism,PBR skin,film grain;teal shadows/amber skin/muted-red accent;key45deg L 3200K,rim R 5600K,4:1 contrast.
TEMPLATE:[FACE]+[STYLE],defaults pose={3/4,gaze lens} wardrobe={charcoal knit} camera={85mm f2.8 eye-level} scene={plain studio} neg:new face/plastic/extra fingers
REUSE:swap face facts;keep locks/checklist.
MARA x3,locks held:1 cafe,cream knit,50mm waist-up,hands on cup,window key L.2 night market,red scarf,35mm walking,neon teal/amber.3 desert dawn,tan jacket,85mm profile look-back,sun key L.
CHECK pass/fail:eye shape/spacing+brows?hands 5 fingers/joints?likeness vs#1,drift nose/mouth/mole/hairline?key L/rim R?palette no creep,red<10%?pores/grain,no plastic/noise?Retry 1 var,never face.`;
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
