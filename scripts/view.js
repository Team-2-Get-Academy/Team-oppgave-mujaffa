initialView();

function initialView(){
main.innerHTML =  /*HTML*/`
<button onclick="startGame()">Start Game</button>
`

}

function gameView(){
    main.innerHTML =  /*HTML*/`
    <div id="event">

    </div>
`
}


function showEvent(index){
    
    const eventDiv = document.getElementById("event");
    const eventText = document.createElement("p");
    const eventButton = document.createElement("button")
    eventButton.setAttribute("onclick", "startGame()")
    //eventButton.innerHTML = `${}`
    eventText.innerHTML = `${index}`;
    eventDiv.appendChild(eventText);



}