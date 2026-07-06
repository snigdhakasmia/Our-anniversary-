const typing = document.getElementById("typing");
const sub = document.getElementById("sub");
const button = document.getElementById("openBtn");
const stars = document.getElementById("stars");

const lines = [
    "Among billions of stars...",
    "There was one that always felt like home...",
    "His name is...",
    "AVEEK 💛"
];

let line = 0;
let char = 0;

function typeWriter(){

    if(line >= lines.length){

        sub.innerHTML = "Every star reminds me of you. ✨";
        button.style.display = "inline-block";
        return;

    }

    if(char < lines[line].length){

        typing.innerHTML += lines[line].charAt(char);

        char++;

        setTimeout(typeWriter,70);

    }else{

        setTimeout(()=>{

            typing.innerHTML="";
            line++;
            char=0;

            typeWriter();

        },1800);

    }

}

typeWriter();

for(let i=0;i<180;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.animationDelay=Math.random()*2+"s";

    stars.appendChild(star);

}

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="💖";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,700);

button.onclick=function(){

    alert("The love letter will open in Part 2... 💌");

};