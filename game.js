//  Canvas Dimensions
let canvasX = 700;
let canvasY = 400;

// Background Setup
let brightness = 100;
let darkening = false; // we start during day and darken

// Determining when the joker screen + 'jokers' coins are called
let jokerMode = false;
let jokerShrink = 0; // 0 = off/no movement, -1 = shrink, +1 = expand

// Score tracking
let score = 0;
let collectedCoins = 0;

// Speed of all background elements
let BGSpeed = 4.5;
let BatSpeed = 4;

// Speed of bat

/*        
    DONE!!!!! LIST
    Playable bat character ✔️
    Star graphics + animation ✔️
    Pause button ✔️
    Star fade in and out ✔️
    Day to night animation (call stars if dark enough) ✔️
    Good Coin graphics ✔️
    Good Coin collection gameplay ✔️
    Joker Coin graphics ✔️
    Joker Coin collection gameplay (copy paste good coins code) ✔️
    HighScore tracker + bonus periods ✔️
    Level Endscreen ✔️
    JokerMode ✔️ (have to figure out -- When do we make the screen EXPAND???? maybe we when we call jokermode only)
    Exit and enter joker mode ✔️
    Speed up and slow down based on score✔️
    Shrink ray mode level up✔️

    Buildings + daytime background graphics

    POTENTIAL MODE FOR LATER:
    Random difficult situations -- thunder and lightning (sudden darkness and storm + rain animation)
    For rain -- pro tip -- diagonal movement possible by keeping this.x unchanged and this.y increasing! -- illusion
    Resistance in flying -- slowdown controls -- increase y and x by less etc
    Clouds that pass over the bat and obstruct the view
*/

// Bat (Playable Character) -- character and behaviour definitions
// NOTE -- bat char was not originally drawn at (0,0) so positioning the character is tricky. don't change the constrain values for this.y
// y=110 is central/starting position for bat

//  BAT PLAYER SECTION (1.1)

let Bat = function (x, y, scale) {
  this.x = x;
  this.y = y;
  this.scale = scale;
};

Bat.prototype.fly = function (flyspeed) {
  this.y -= flyspeed; // minus goes UP!
};

Bat.prototype.fall = function (fallspeed) {
  this.y += fallspeed; // plus goes DOWN!
  // change number to something else to change the speed
};

Bat.prototype.create = function () {
  let sf = this.scale; // scaling factor
  noStroke();

  // red eyes for night vision
  if (brightness < 10) {
    fill(255, 255, 255);
    textSize(10);
    textFont("Arial");
    textStyle(BOLDITALIC);
    text("x3 POINTS!", 640, 60); // triple bonus message

    colorMode(RGB);
    fill(255, 0, 0);
    
  } else {
    colorMode(RGB);
    fill(0, 0, 0);
  }

  // Upper ear (black in daytime, red, redrawn in draw function at night)

  rect(this.x + 172 * sf, this.y + 165 * sf, 5 * sf, 5 * sf, 10);
  rect(this.x + 172 * sf, this.y + 179 * sf, 5 * sf, 5 * sf, 10);

  fill(0, 0, 0); // bat body and wings always black

  // Body
  ellipse(this.x + 138 * sf, this.y + 172 * sf, 82 * sf, 19 * sf);
  arc(
    this.x + 139 * sf,
    this.y + 146 * sf,
    62 * sf,
    70 * sf,
    radians(256),
    radians(475)
  );
  arc(
    this.x + 139 * sf,
    this.y + 202 * sf,
    62 * sf,
    70 * sf,
    radians(251),
    radians(475)
  );

  // Upper wing spikes
  arc(
    this.x + 131 * sf,
    this.y + 155 * sf,
    34 * sf,
    21 * sf,
    radians(251),
    radians(476)
  );
  arc(
    this.x + 133 * sf,
    this.y + 137 * sf,
    34 * sf,
    21 * sf,
    radians(251),
    radians(476)
  );
  arc(
    this.x + 131 * sf,
    this.y + 122 * sf,
    34 * sf,
    21 * sf,
    radians(207),
    radians(476)
  );

  // Lower wing spikes
  arc(
    this.x + 136 * sf,
    this.y + 187 * sf,
    34 * sf,
    21 * sf,
    radians(251),
    radians(476)
  );
  arc(
    this.x + 135 * sf,
    this.y + 204 * sf,
    34 * sf,
    21 * sf,
    radians(251),
    radians(476)
  );
  arc(
    this.x + 130 * sf,
    this.y + 223 * sf,
    34 * sf,
    21 * sf,
    radians(251),
    radians(476)
  );
};

Bat.prototype.collisionChecker = function (coin, coinType) {
  let sf = this.scale;

  // CHECKING FOR COIN COLLISIONS
  if (
    /* upper big rect spike */
    (coin.x >= this.x + 140 * sf &&
      coin.x <= this.x + 140 * sf + 28 * sf &&
      coin.y >= this.y + 110 * sf &&
      coin.y <= this.y + 110 * sf + 53 * sf) ||
    /* lower big rect spike */
    (coin.x >= this.x + 140 * sf &&
      coin.x <= this.x + 140 * sf + 28 * sf &&
      coin.y >= this.y + 180 * sf &&
      coin.y <= this.y + 180 * sf + 53 * sf) ||
    /* head spike */
    (coin.x >= this.x + 100 * sf &&
      coin.x <= this.x + 100 * sf + 80 * sf &&
      coin.y >= this.y + 164 * sf &&
      coin.y <= this.y + 164 * sf + 15 * sf)
  ) {
    // SUCCESS -- IF SUCCESSFULLY COLLIDED, THEN:
    coin.x = -10; //move coin off screen
    coin.y = -10;
    collectedCoins++;

    if (brightness == 0 && coinType > 0 /*bonus good coin points*/) {
      // collecitng coins complete darkness gives you a triple score!
      score += coinType * 30;
    } else {
      score += coinType * 10; // coinType is -ve for bad coins, +ve for good coins. The score is thus adjusted accordingly
      // x10 because we're counting in tens
    }
    

  }
};

let bat; // declare bat variable

// BACKGROUND BULIDINGS SECTION (1.2)


// STAR ANIMATION SECTION (1.3)

let Star = function () {
  this.x = Math.random() * canvasX;
  this.y = Math.random() * canvasY;
  this.scale = Math.random() * 10;
};

Star.prototype.create = function () {
  colorMode(HSB);
  fill(0, 0, 120 - 2 * brightness);
  ellipse(this.x, this.y, this.scale, this.scale);
};

Star.prototype.animate = function (starSpeed) {
  //if the star is still within the canvas dimensions
  if (this.x > 0) {
    //move the star leftward
    this.x -= starSpeed;
  } else {
    //  automatically stop the animation (ie, doesn't decrease starSpeed)

    //Math.randomise x, y and size again
    //so it looks like a new star!
    this.x = constrain(Math.random() * canvasX, 0, canvasX);
    this.y = constrain(Math.random() * canvasY, 0, canvasY);
    this.scale = Math.random() * 10;
    //add horizontal canvas size to x so it resets to right of canvas
    this.x += canvasX;
  }
};

// CREATE STAR OBJECTS

let noOfStars = 25; // how many stars?
let stars = []; // dynamic array of star objects
for (let i = 0; i < noOfStars; i++) {
  stars.push(new Star()); //creates a new (current) instance of the star

  //Objects in this array are named stars[1], stars[2]... etc

  // The objects in the array can be called later from the draw function  using stars[index]
}

//Objects in this array are named stars[1], stars[2]... etc

// The objects in the array can be called later from the draw function  using stars[index]

// BACKGROUND COLOUR ANIMATION (1.4)

function colourBackground(colourspeed) {
  // BACKGROUND COLOUR ANIMATION -- deciding current brightness
  if (brightness >= 100) {
    darkening = true; // we are now DARKENING
    brightness -= colourspeed;
  } else if (brightness <= 0) {
    darkening = false; // we are now BRIGHTENING
    brightness += colourspeed;
  } else {
    if (darkening) {
      // we are DARKENING. keep decreasing brightness.
      brightness -= colourspeed;
    } else {
      // we are BRIGHTENING. keep increasing brightness.
      brightness += colourspeed;
    }
  }

  // draw sky at the pre-determined brightness
  colorMode(HSB); // switch colour mode to HSB for easy brightness manipulation
  background(210, 100, brightness);
  colorMode(RGB); // switch back for other elements to run normally on rgb
}

function preload() {
  // Load imported font before setup
    jokerFont = loadFont("JokerFont.ttf");
    batFont = loadFont("batfont.ttf")
    batFontFill = loadFont("batFontFill.ttf")
}

function setup() {
  createCanvas(canvasX, canvasY);
  bat = new Bat(30, 100, 0.7); // create an instance of Bat

  // Game audio/music
  let audioPlayer;
  audioPlayer = createAudio("batmantheme.mp3");
  audioPlayer.showControls();
}

let Coin = function (x, y) {
  this.x = x;
  this.y = y;
};

Coin.prototype.create = function () {
  rectMode(CENTER);
  colorMode(RGB);
  fill(0, 0, 0);
  ellipse(this.x, this.y, 25, 25);
  fill(255, 234, 0);
  ellipse(this.x, this.y, 20, 20);
  fill(0, 0, 0);
  triangle(
    this.x,
    this.y + 2.5,
    this.x + 12.5,
    this.y - 12.5,
    this.x - 12.5,
    this.y - 12.5
  );
};

Coin.prototype.animate = function (coinSpeed) {
  //if the coin is still within the canvas dimensions
  if (this.x > -25) {
    //move the coin leftward
    this.x -= coinSpeed;
  }
};

// make several coin instances
let coins = [];
let noOfCoins = 15;
let coinDistance = 150; // x distance between each coin drawn
let winPercent = 50;

for (let i = 0; i < noOfCoins; i++) {
  coins.push(
    new Coin(
      i * coinDistance + 300 /*300 = space before coins start showing up*/,
      Math.random() * 390
    )
  );
}

// JOKER POWERDOWN

let jokerTextSize = 40;
let purpleCircleSize = 200;

let Joker = function (x, y) {
  this.x = x;
  this.y = y;
};

Joker.prototype.create = function () {
  // joker powerdown
  rectMode(CENTER);
  fill(110, 28, 168);
  rect(this.x, this.y, 25, 25, 10);
  fill(30, 255, 0);
  rect(this.x, this.y, 20, 20, 10);
  fill(110, 28, 168);
  ellipse(this.x, this.y, 15, 19);
  fill(30, 255, 0);
  ellipse(this.x, this.y, 15, 5);
};

Joker.prototype.animate = function (jokerSpeed) {
  //if the joker is still within the canvas dimensions
  if (this.x > -25) {
    // create jitter
    this.x -=
      Math.round(
        Math.random() ? 1 : -1
      ) /* 50% random chance of assignment of negative or positive sign, so it can fluctuate up or down*/ *
      (Math.random() * 7) /*random distance up or down*/;

    // moves downward offscreen -- appears diagonal because of the jitter
    this.y += jokerSpeed / 2.5; // stays onscreen for double the time as good coins
  }
};

Joker.prototype.isOffscreen = function () {
  return this.x < -25 || this.y > canvasY + 25;
};

createJokerScreen = function () {
  fill(110, 28, 168);
  ellipse(350, 200, purpleCircleSize, purpleCircleSize);

  textFont(jokerFont);
  textSize(jokerTextSize);
  textAlign(CENTER, CENTER);
  fill(30, 255, 0);
  text("Why so", 350, 180);
  text("serious?", 355, 215);
};

// JOKER MODE
// make several joker instances
let jokers = [];
let noOfJokers = 15;
let jokerDistance = 150; // x distance between each joker drawn

for (let i = 0; i < noOfJokers; i++) {
  // temp -- trigger when the jokers show up. in that case, make 300 below 0 instead
  jokers.push(
    new Joker(
      i * jokerDistance + 300 /*300 = space before jokers start showing up*/,
      Math.random() * 390
    )
  );
}

// JOKER MODE SETUP
  // choose a random minute time between 0 and maxJokerTime
  // when that random minute occurs, display jokermode and expand

  let maxJokerTime = 25; // within first 25 of gameplay
  let randomTimeOne = Math.round(Math.random()*maxJokerTime)+10; // 10sec delay 


// LEVELS, ENDSCREEN

let leveller = 0;
EndScreen = function ()
{
  background(0,0,0);
  textFont(batFont);
  textSize(50);
  textAlign(CENTER, CENTER);
  fill(255,255,255);
  text("LEVEL", 350, 150);

  if(score >= (winPercent/100)*(noOfCoins*10))
  {
    leveller = 1;
    fill(255,255,255);
    text("COMPLETE", 355, 190); 
    textFont(batFontFill);
    text(score, 340, 100); // score in bold
    textSize(20);
    text("CLICK TO ADVANCE TO THE NEXT",350,270);
  }
  else
  {
    leveller = -1;
    fill(255,255,255);
    text("FAILED.", 355, 190); 
    textFont(batFontFill);
    text(score, 340, 100); // score in bold
    textSize(20);
    text("CLICK TO TRY AGAIN!",350,270);
    textSize(18);
    text("COLLECT AT LEAST "+ winPercent + "% COINS TO WIN",350,300);

  }
  
  ellipse(Math.random()*400,Math.random()*700, Math.random()*5, Math.random()*5)
}


function draw() {
    
  //Constrains
  bat.y = constrain(bat.y, -70, 230);
  
  colourBackground(0.05); //calls bg function 
  
  // JOKER MODE CALLING
  
  // Time
  let currentSec = second();
  // CALLING JOKERMODE
  
  // Uncomment the following to see jokermode approaching:
 //console.log(randomTimeOne);
  //console.log(currentSec);
  if(randomTimeOne == currentSec && leveller!=1 && leveller!=-1)
    {
      jokerMode = true;
      jokerShrink = +1;
      randomTimeOne = -1; // prevent re-triggering Joker Mode

    }
  
  // JOKER MODE HANDLING
  if (jokerMode) 
    {
      let noOfOffscreenJokers = 0;
        createJokerScreen(); // draw Why So Serious? purple bg with text

        if (purpleCircleSize < 1000 && jokerShrink == 1) {
            // +1/EXPAND the Why So Serious? to fill the screen
            jokerTextSize += 0.2;
            purpleCircleSize += 12;
        } 
        else if(purpleCircleSize > 1000)
          {
                // 0/ STATIC BACKGROUND SCREEN
                jokerShrink = 0;
                // draw all the joker coins to come and attack once screen is fully purple

              for (let i = 0; i < noOfJokers; i++) 
              {
                jokers[i].create();
                jokers[i].animate(BGSpeed);
                bat.collisionChecker(jokers[i], -1);
                
                if(jokers[i].isOffscreen())
                {
                  noOfOffscreenJokers++;
                  }
              }
                

              }
            
            
          if(noOfOffscreenJokers==noOfJokers)
          {
                jokerShrink = -1;
          }
    
     } // closes if(JokerMode) block
  
  if(jokerShrink == -1)
    {
      // -1/SHRINK the Why So Serious? disappears from screen
      jokerTextSize -= 0.2;
      purpleCircleSize -= 12;
      
    }
    if(purpleCircleSize<1)
      {
        // turn off JokerMode
        jokerMode = false;
      }
      


  if (brightness < 50) {
    // it's now dark enough for STARS

    // Constrain the initial position within canvas boundaries for ALL star objects in the obj array
    for (let i = 0; i < noOfStars; i++) {
      stars[i].x = constrain(stars[i].x, 0, canvasX);
      stars[i].y = constrain(stars[i].y, 0, canvasY);
    }

    //CREATE & ANIMATE ALL THE STARS
    for (let i = 0; i < noOfStars; i++) {
      stars[i].create();
      stars[i].animate(BGSpeed);
    }
  }


  // COINS CREATE + GAMEPLAY
  for (let i = 0; i < noOfCoins; i++) {
    // draw the coin, then check for a collision constantly
    coins[i].create();
    coins[i].animate(BGSpeed);
    bat.collisionChecker(coins[i], +1);
  }
  
  // END SCREEN WHEN LAST COIN IS OFFSCREEN
  if(coins[noOfCoins-1].x<0 || coins[noOfCoins-1].y>400) 
  {
    if(leveller!=9) // this allows for "retry"
      {
        EndScreen();
      }

  }

  // SCOREBOARD in RH corner
  textFont("Courier New");
  fill(255, 255, 255);
  textSize(30);
  text(score, 650, 40);
  
  // CREATE THE BAT PLAYER
  bat.create();

  // KEYBOARD INPUT HANDLING TO MOVE BAT
  if (keyIsPressed) {
    if (keyCode === UP_ARROW) {
      bat.fly(BatSpeed); //pass in speed
    } else if (keyCode === DOWN_ARROW) {
      bat.fall(BatSpeed);
    } else {
      // default : when some irrelevant key is pressed
      bat.fall(0.3); // force of gravity
    }
  } // default : when no key is pressed
  else {
    bat.fall(0.3); // force of gravity. fall at speed 1. makes movement smoother in between up and down

  }
} // closes draw() 

mouseClicked = function()
{
  if(leveller == 1) // advance to next level
  {
    leveller = 9; // random code to reset leveller
    // restart program
    score = 0;
    // make gameplay harder
    noOfCoins+=10;
    coinDistance-=0.5;
    BGSpeed+=0.5;
    BatSpeed+=0.5;
    if(Bat.scale>=0.5)
    {
          Bat.scale-=0.1;
    }
    if(winPercent<100)
    {
      winPercent++;
    }
    
    // reset all coins
      for (let i = 0; i < noOfCoins; i++)
      {
        coins[i].x = i * coinDistance + 300;
        coins[i].y = Math.random()*390;
      }
    
    leveller = 0;
  }
  
  else if(leveller == -1) //retry level
  {
    leveller = 0;
    // restart program
        score = 0;

    // reset all coins
      for (let i = 0; i < noOfCoins; i++)
      {
        coins[i].x = i * coinDistance + 300;
        coins[i].y = Math.random()*390;
      }
    
    leveller = 8;
  }
  
  else if(leveller == 0)
    {
      // PAUSE BUTTON
        if (isLooping()) {
      noLoop();
    } else {
      loop();
    }
    
    }
}
