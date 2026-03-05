initialView();

function initialView(){
main.innerHTML =  /*HTML*/`
<div id="car"></div>
<div class="gameView">
<button class="startButton" onclick="startGame()">Start Game</button>
</div>
`

}

function gameView(){
    main.innerHTML =  /*HTML*/`

    <div class="gameView">
    <div id="eventView">
    <div id="car"></div>
    <div id="event">
    </div>
    <div  hidden class="replyButton"></div>
    <img hidden id="kompis" src="./designs/Hans.png">
    <img hidden id="upgrade" src="./designs/tyggegummi.png">
    <img hidden id="blonde" src="./designs/DumBlondie.png">
    <button hidden class="nextButton" onclick="eventPicker()">Next</button>
    </div>
    </div>
`
}

function winGame(){
    main.innerHTML =  /*HTML*/`
    
    <h1>Du har feteste volvoen i hele Nøtterøy!<h1>
    <img id="HansVolvo" class="car-layer" src = "./designs/HansVolvo.png">
        <img id="volvo" class="car-layer" src="./designs/OGVolvo.png">
        <img id="red" class="car-layer" src="./designs/RedVolvo.png">
        <img id="dekk" class="car-layer" src="./designs/DekkVolvo.png">
        <img id="felger" class="car-layer" src="./designs/FelgerVolvo.png">
        <img id="wonderbaum" class="car-layer" src="./designs/WonderbaumVolvo.png">
        <img id="blackWindow" class="car-layer" src="./designs/blackWindowVolvo.png">
    `
    
}

function showEvent(index){
    
    const eventDiv = document.getElementById("event");
    const eventText = document.createElement("p");
    eventText.innerHTML = `${index}`;
    eventDiv.appendChild(eventText);


}

function buttonPrint(){
    console.log("Button Test")
    const  buttonDiv = document.getElementsByClassName("replyButton")[0];
    replies.forEach((replies,) => {
        const replyButton = document.createElement("button")
        replyButton.setAttribute("onclick", "isCoolnessOver66(this.innerHTML)", "onclick", "removeButton()")
        replyButton.innerHTML = replies;
        buttonDiv.appendChild(replyButton);
    }
    ) }

function removeButton(){
        const  buttonDiv = document.getElementsByClassName("replyButton")[0];
        const eventDiv = document.getElementById("event");
        buttonDiv.innerHTML = null;
        eventDiv.innerHTML = null;

    }

