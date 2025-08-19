const buttonColours = ["red","blue","green","yellow"];
var gamePattern = [];
var userClickedPattern = [];
var level = 0;
var started = false;




function nextSequence()
{
    userClickedPattern = [];
    level++;
    $("h1").text("Level "+level);
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    playSound(randomChosenColour);





    
}

function playSound(name) {
    var audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
  }

$(".btn").on("click",function()
{


    var userChosenColour = $(this).attr("id");
    animatePress(userChosenColour);
    playSound(userChosenColour);
    userClickedPattern.push(userChosenColour);

    checkAnswer(userClickedPattern.length-1);
   
    
    

});


function animatePress(currentColor)
{
    
    $("#"+currentColor).addClass("pressed");

    setTimeout(function() {

        $("#"+currentColor).removeClass("pressed");

      }, 100);
}


$(document).on("keydown",function(){

    if (!started) {
        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
      }
    

})


function checkAnswer(currentLevel)
{

    if(userClickedPattern[currentLevel] === gamePattern[currentLevel])
    {

        if(gamePattern.length === userClickedPattern.length)
        {

            setTimeout(function() {

                nextSequence();
        
              }, 1000);

              

        }
        
    }

    else{

        var audio = new Audio("sounds/wrong.mp3");
        audio.play();

        $("body").addClass("game-over");

    setTimeout(function() {

        $("body").removeClass("game-over");

      }, 200);

      $("h1").text("Game Over, Press Any Key to Restart");

      startOver();


        
    }

}

function startOver()
{
    level = 0
    gamePattern = [];
    started = false;

}




























