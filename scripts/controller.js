function startGame(){
    gameView();
    render();
    eventPicker();
}


function eventDelayer(){
    setTimeout(eventPicker(), 5000);
}
function eventPicker(){
    removeButton();
    randomEvent = eventName[Math.random()* eventName.length |0 ];
    if (coolness >=125){
        winGame();
    }
    else {
      eventHandler(randomEvent);
    }
}


function eventHandler(val){
    const blondDame = document.getElementById("blonde");
    const kompisVis = document.getElementById("kompis");
    const upgradeVis = document.getElementById("upgrade");
    const buttonVis = document.getElementsByClassName("replyButton")[0];
    const nextButton = document.getElementsByClassName("nextButton")[0];
    if (val == "dame"){
        blondDame.removeAttribute("hidden");
        nextButton.removeAttribute("hidden");
        kompisVis.hidden = true;
        upgradeVis.hidden = true;
        buttonVis.hidden = true;
        hasGummi();
    }
    else if(val == "kompis"){
        kompisVis.removeAttribute("hidden");
        buttonVis.removeAttribute("hidden");
        blondDame.hidden = true;
        upgradeVis.hidden = true;
        nextButton.hidden = true;
        isCool();
    }
    else if(val == "carUpgrades"){
        upgradeVis.removeAttribute("hidden");
        nextButton.removeAttribute("hidden");
        blondDame.hidden = true;
        kompisVis.hidden = true;   
        buttonVis.hidden = true; 
        randomSelector();
    }
    else{

    }
}

