function startGame(){
    gameView();
    setTimeout(eventPicker, 30);
}
function eventPicker(){
    randomEvent = eventName[Math.random()* eventName.length |0 ];
    console.log(randomEvent);
    eventHandler(randomEvent);
}


function eventHandler(val){
    console.log("eventhandler");
    if (val == "dame"){
        console.log("dame")
        hasGummi();
    }
    else if(val == "kompis"){
        console.log("kompis")
        isCool();
    }
    else if(val == "carUpgrades"){
        console.log("carUpgrade")
        randomSelector();
    }
    else{
        console.log("error")
    }
}