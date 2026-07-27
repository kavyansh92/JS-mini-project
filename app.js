let userSeq = [];
let gameSeq = [];
let highScore = 0;
let highSeq = [];

let btnSeq = ["yellow", "red", "purple", "green"];

let level = 0;
let started = false;

let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");

document.addEventListener("keypress", function() {
    if(started == false) {
        console.log("game started");
        started = true;
    }

    levelUp();
});

function displayHighScore() {
    for(let i=0; i<highSeq.length; i++) {
        if(highScore < highSeq[i]) {
            highScore = highSeq[i];
        }
    }

    h3.innerText = `High Score : ${highScore}`;
}

function checkAns(idx) {
    if(userSeq[idx] == gameSeq[idx]) {
        if(userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br>Press any key to restart.`
        document.querySelector("body").style.backgroundColor = "red";

        displayHighScore();

        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "white";

        }, 250);
        reset();
    }
}

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");

    }, 250)
}

function levelUp() {
    userSeq = [];
    level++;
    highSeq.push(level);

    h2.innerText = `level ${level}`;
    let randomIdx = Math.floor(Math.random() * 3);
    let randomColor = btnSeq[randomIdx];
    let randomBtn = document.querySelector(`.${randomColor}`);

    gameSeq.push(randomColor);
    console.log(gameSeq);
    
    btnFlash(randomBtn);

}

function btnPress(btn) {
    btn = this;

    btnFlash(btn);

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".box");

for(btn of allBtns) {
    btn.addEventListener("click", btnPress)
}

function reset() {
    started = false;
    userSeq = [];
    gameSeq = [];
    level = 0;
}