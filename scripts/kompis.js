const kompis = {
  voiceLines: {
    positive: "Halla, kompis! Fet Volvo!",
    neutral: "Helt grei bil, kompis. Den triller i hvert fall!",
    negative: "Eier du ikke skam? Få den skrotkjerra der av veien!",
    wrongGreeting: "Tror du virkelig jeg flytter meg for den hilsenen der? Se å få deg et kurs i folkeskikk, gutt."
  }
};


function isCool() {
    buttonPrint()
    if (coolness >= 80) {
        showEvent(kompis.voiceLines.positive);
    } else if (coolness >= 40 ) {
        showEvent(kompis.voiceLines.neutral);
    } else {
        showEvent(kompis.voiceLines.negative);
    }
    
}

function isCoolnessOver66(val) {
    const showEventInnhold = showEvent;
    console.log(val)
    console.log(showEventInnhold)
    if (val == "Fetere enn drittkjerra di!" && showEventInnhold == "Halla, kompis! Fet Volvo!" ){
        removeButton();
        eventPicker();
    } else if (val = "Triller nesten like fort som morra di!" && showEventInnhold == "Helt grei bil, kompis. Den triller i hvert fall!"){
        removeButton();
        eventPicker();
       } else if(val = "Mista skammen min i morra di igår kveld!" && showEventInnhold == "Eier du ikke skam? Få den skrotkjerra der av veien!"){
        removeButton();
        eventPicker();
       }
     else {
        showEvent(kompis.voiceLines.wrongGreeting);
        console.log("Feil SVar")
    }


}


