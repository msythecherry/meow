let score = 0;
const scoreel = document.getElementById("sco");
let status = "needy";
const statusel = document.getElementById("stat");
const picture = document.getElementById("kitpic");
let comm = "meow";
const comment = document.getElementById("com");
let i = 0;
let luck = 0;
const scoredispel = document.getElementById("scoredisp");
const game=document.getElementById("game");
const button=document.getElementById("butt");
game.style.display="none";

function pet(){
luck = Math.floor(Math.random() * (10-1+1))+1;
if (luck==1||luck==3||luck==5||luck==9)
    {
    score = score + 1;
    scoreel.textContent=score;
    status = "happy";
    statusel.textContent=status;
    picture.src = "pics/Yay.png";
    picture.alt = "happy cat";
    comm = "meow:3";
    comment.textContent=comm;
}
else if (luck==2||luck==6||luck==8)
{
    score = score + 2;
    scoreel.textContent=score;
    status = "annoyed";
    statusel.textContent=status;
    picture.src = "pics/Annoy.png";
    picture.alt = "annoyed cat";
    comm = "meow meow matherchod";
    comment.textContent=comm;
}
else
{
    status = "angry";
    statusel.textContent=status;
    picture.src = "pics/Angry.png";
    picture.alt = "angry cat";
    comm = "MEOW-_-";
    comment.textContent=comm;
    scoredisp=score;
    scoredispel.textContent=scoredisp;
    game.style.display="block";
    button.disabled = true;
}

}

function restart(){
    score=0;
    scoreel.textContent=score;
    status="needy";
    statusel.textContent=status;
    picture.src = "pics/Needy.png";
    picture.alt = "needy cat",
    comm = "meow";
    comment.textContent=comm;
    i=0;
    game.style.display="none";
    button.disabled = false;
}

