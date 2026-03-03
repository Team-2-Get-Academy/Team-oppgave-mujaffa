
function randomSelector(){
    let randomPickUp = pickUps[Math.floor(Math.random() * pickUps.length |0)]
    selectedPickUp = randomPickUp;
    getRandomPickUp(selectedPickUp)
}
function getRandomPickUp(selectedPickUp){
    console.log(selectedPickUp)
    if (selectedPickUp == "carUpgrades"){
        console.log("Random Upgrade")
        getRandomUpgrade();
    }
    else if (selectedPickUp == "gummi"){
        console.log("Gummi")
        gummi += 1;
    }
    else {
        console.log("error")
    }
}

function getRandomUpgrade(){
    let randomUpgrade = carUpgrades[Math.floor(Math.random() * carUpgrades.length | 0)]
    selectedUpgrade = randomUpgrade;
    console.log(selectedUpgrade)
    usedUpgrade(selectedUpgrade)
}

function usedUpgrade(selectedUpgrade){
    spliceNumber = carUpgrades.indexOf(selectedUpgrade)
    console.log(spliceNumber)
    carUpgrades.splice(spliceNumber, 1)
    console.log(carUpgrades)
}


// showEvent()