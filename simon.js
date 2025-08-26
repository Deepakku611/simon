let gamesequence = [];
let usersequence = [];

let btns = ["red","yellow","purple","green"];

let start = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress" ,function(){
    if(start == false)
    {
        console.log("started");
        start = true;

        levelup();
    }
});

function gameflash(btnx)
{
    btnx.classList.add("flash");
    setTimeout(function(){
        btnx.classList.remove("flash");
    }, 500);
}

function userflash(btnx)
{
    btnx.classList.add("user");
    setTimeout(function(){
        btnx.classList.remove("user");
    }, 250);
}

function levelup(){
    usersequence = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randinx = Math.floor(Math.random()*3);
    let randcolor = btns[randinx];
    let randbtn = document.querySelector(`.${randcolor}`);
    // console.log(randinx);
    // console.log(randcolor);
    // console.log(randbtn);
    gamesequence.push(randcolor);
    console.log(gamesequence);
    gameflash(randbtn);
}

function checkans(idx){

    if(usersequence[idx] === gamesequence[idx])
    {
        if(usersequence.length == gamesequence.length)
        {
           setTimeout(levelup(), 1000);
        }
    }
    else
    {
        h2.innerHTML = `game is over! your score was <b>${level}</b> <br>press any key to start.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor = "white";
        }, 250);
        reset();
    }
}

function btnpress()
{
    let btn = this;
    userflash(btn);

    usercolor = btn.getAttribute("id");
    usersequence.push(usercolor);

    checkans(usersequence.length-1);
}

let allbtn = document.querySelectorAll(".btn");

    for(btn of allbtn)
    {
        btn.addEventListener("click",btnpress);
    }

    function reset()
    {
        start = false;
        gamesequence = [];
        usersequence = [];
        level = 0;
    }
