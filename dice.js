var imgDice=document.querySelector("img");
var dice=document.querySelector("#dice1");
var button=document.querySelector("#buttonid");
var round=document.querySelector("h1");
var win=document.querySelector("h2");
 var c=0;
button.addEventListener("click",function(e){
    e.preventDefault();
    round.textContent="Round:"+(c++);
    var rand=Math.ceil(Math.random()*6);
    var count=Math.ceil(Math.random()*6);
    imgDice.setAttribute("src",images/${rand}.png);
    dice.setAttribute("src",images/${count}.png);
    if(rand>count){
        win.textContent="Winner:"+"1"
    }
    else if(count==rand){
        win.textContent="Winner:"+"draw"
    }
    else{
        win.textContent="Winner:"+"2"
    }

});