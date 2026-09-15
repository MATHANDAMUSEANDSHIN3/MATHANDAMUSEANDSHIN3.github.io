const effectImage = new Image();
effectImage.src = "click_effect.png";

const effectFrameWidth = 64;
const effectFrameHeight = 160;
const effectTotalFrames = 8;

const effects = [];

function createEffect(x, y) {


    effects.push({
        x,
        y,
        frame: 0,
        counter: 0,
        frameSpeed: 6,
        finished: false
    });


}

function updateEffects() {


    effects.forEach(effect => {

        effect.counter++;

        if (effect.counter >= effect.frameSpeed) {

            effect.counter = 0;
            effect.frame++;


            if (effect.frame >= effectTotalFrames) {
                effect.finished = true;
            }

        }

    });

    for (let i = effects.length - 1; i >= 0; i--) {

        if (effects[i].finished) {
            effects.splice(i, 1);
        }

    }

}

function drawEffects(ctx) {

   

    effects.forEach(effect => {



        ctx.drawImage(
            effectImage,

            effect.frame * effectFrameWidth,
            0,
            effectFrameWidth,
            effectFrameHeight,

            effect.x,
            effect.y,
            effectFrameWidth,
            effectFrameHeight
        );

    });

}