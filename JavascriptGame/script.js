function startApp(){
    document.getElementById("screen1").style.display = "block";
    document.getElementById("screen2a").style.display = "none";
    document.getElementById("screen2b").style.display = "none";
    document.getElementById("screen3").style.display = "none";

    document.getElementById("howManyPlayers").addEventListener("change",createTextInput);
}

startApp();


function createTextInput(){

    var p = document.getElementById("howManyPlayers").selectedIndex ;
    var numberOfPlayers = document.getElementById("howManyPlayers").options[p].value;
    document.getElementById("howManyPlayers").style.display = "none";  


    document.getElementById("question").innerHTML = "Enter Name of Players";

    var docfrag = document.createDocumentFragment();

    var inputElement, myButton;

    for(i = 0; i < numberOfPlayers; i = i + 1){

        inputElement = document.createElement("INPUT");
        inputElement.setAttribute("type","text");
        inputElement.setAttribute("class","nameInput");
        inputElement.setAttribute("id","PlayerName" + i);
        inputElement.setAttribute("value","Name of Player" + (i + 1));

        inputElement.onclick = function() {
            this.value = "";
        }
        docfrag.appendChild(inputElement);
        docfrag.appendChild(document.createElement("BR"));
        docfrag.appendChild(document.createElement("BR"));

    }

    myButton = document.createElement("INPUT");
    myButton.setAttribute("type","button");
    myButton.setAttribute("value","Submit Names");
    myButton.setAttribute("id","submitNames");

    myButton.onclick = function(){
        StoragePlayers(numberOfPlayers);
    }

    docfrag.appendChild(myButton);
    document.getElementById("screen1").appendChild(docfrag);

}

function StoragePlayers(numberOfPlayers){

    function Player(name){
        this.name = name; 
    }
    Player.prototype.setTime = function(bestTime, totalTime){
        this.bestTime = bestTime;
        this.averageTime = totalTime / numberOfRounds;
    }

    var i, players = []
    for (i = 0; i < numberOfPlayers; i++){
        players[i] = new Player(document.getElementById("playerName"+ i).value);
    }
    createGame(players,10);    
}


function createGame(players,roundsPerPlayer) {

    document.getElementById("screen1").style.display = "none";
    document.getElementById("screen2a").style.display = "block";
    document.getElementById("screen2b").style.display = "block";
    
    showAsButton("Start Game");
    var timesClicked = 1, oneSet = roundsPerPlayer + 1
    createdTime, reactionTime, totalTime = 0 ,bestTime = 0
    numberOfPlayers = players.length
    playerNumber = 0
    status = "button";

    document.getElementById("answer").onclick = function(){

        switch(status){
            case "button":
                if (timesClicked == oneSet * numberOfPlayers + 1 ){
                    displayResults(players);
                } else {
                    totalTime = 0;
                    reactionTime = 0;
                    bestTime = 0;
                    document.getElementById("besttime").innerHTML = 0;
                    document.getElementById("reactiontime").innerHTML = 0;
                    document.getElementById("averagetime").innerHTML = "-";
                    removeAllShapes();
                    createdTime = createAllShapes();
                    document.getElementById("answer").className = "shape";
                    status = "shape";
                }
                break;
            case "shape":
                reactionTime = (Date.now() - createdTime) / 1000;
                totalTime = totalTime + reactionTime;
                if (reactionTime < bestTime  || bestTime == 0){
                    bestTime = reactionTime;
                }
                document.getElementById("besttime").innerHTML = bestTime;
                document.getElementById("reactiontime").innerHTML =  reactionTime;

                if (timesClicked%oneSet == 0){
                    players[playerNumber].setTime(bestTime,totalTime,roundsPerPlayer);
                    
                
                document.getElementById("averagetime").innerHTML = players[playerNumber].averageTime;
                document.getElementById("instructions").innerHTML = "End of Game";
                playerNumber++;
                status = "button";
                removeAllShapes();
                showAsButton("Cick Here to continue");
                }
                else {
                    removeAllShapes();
                    createdTime = createAllShapes();
                }
                break;
        }
        timesClicked++ ;
    };    
}

function showAsButton(message){
    document.getElementById("answer").className = "instructionbutton";
    document.getElementById("answer").style.display = "block";
    document.getElementById("answer").innerHTML = message;
}

function removeAllShapes(){
    var i;

    for (i = 1;i <= 10,i++){

        document.getElementById("shape" + i).style.display = "none";
    }
    document.getElementById("answer").style.display = "none";
}

function createAllShapes(){
    var i, createTime,answerIndex,answerColor,width,height,top,left,shape,color,idName,maxWidth,maxHeight;


    maxWidth = document.getElementById("screen2b").clientWidth * 0.2;
    maxHeight = document.getElementById("screen2b").clientHeight * 0.2;

    answerIndex =  Math.floor(Math.random() * 10) + 1;
    
    answerColor = getColor();

    for (i = 1, i <= 10; i = i - 1){
    
    }
}