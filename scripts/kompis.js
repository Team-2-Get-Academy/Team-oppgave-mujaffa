const kompis = {
    voiceLines: {
        positive: "Halla kompis, fet Volvo!",
        negative: "Hva i alle dager er det for en skrotkjerre?"
    }
}

function isCool() {
    if (cool === true) {
       console.log(kompis.voiceLines.positive)
       showEvent(kompis.voiceLines.positive)
    }
    else {
        console.log(kompis.voiceLines.negative)
        showEvent(kompis.voiceLines.negative)
    }
}


