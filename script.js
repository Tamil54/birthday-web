// ========================================
// BIRTHDAY DATE LOCK
// ========================================


   function checkDate(){

    const date=document.getElementById("birthdayDate").value;

    if(date==="2026-07-15"){

        document.getElementById("lockScreen").style.display="none";

        const page=document.getElementById("birthdayPage");

        page.style.display="flex";

    }

    else{

        document.getElementById("error").innerHTML="❌ Wrong Date!";

    }

}
// ========================================
// CELEBRATE BUTTON
// ========================================

function celebrate() {

    launchConfetti();

    randomHearts();

    glowCard();

}


// ========================================
// CONFETTI EFFECT
// ========================================

function launchConfetti() {

    if (typeof confetti === "function") {

        confetti({

            particleCount: 250,

            spread: 180,

            origin: {

                y: 0.6

            }

        });

    }

}


// ========================================
// HEART ANIMATION
// ========================================

function randomHearts() {

    for (let i = 0; i < 30; i++) {

        let heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";

        heart.style.left = Math.random() * window.innerWidth + "px";

        heart.style.top = window.innerHeight + "px";

        heart.style.fontSize = (20 + Math.random() * 25) + "px";

        heart.style.zIndex = "9999";

        heart.style.pointerEvents = "none";

        heart.style.transition = "all 4s linear";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.style.transform =
                "translateY(-900px) rotate(720deg)";

            heart.style.opacity = "0";

        }, 100);

        setTimeout(() => {

            heart.remove();

        }, 4000);

    }

}


// ========================================
// GLOW EFFECT
// ========================================

function glowCard() {

    const card = document.querySelector(".card");

    card.style.boxShadow =
        "0 0 40px #ffffff,0 0 80px hotpink";

    setTimeout(() => {

        card.style.boxShadow =
            "0 15px 40px rgba(0,0,0,.25)";

    }, 2000);

}


// ========================================
// ENTER KEY SUPPORT
// ========================================

document
.getElementById("birthdayDate")
.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        checkDate();

    }

});


// ========================================
// CREATE SPARKLES
// ========================================

function createSparkles(){

    for(let i=0;i<40;i++){

        let sparkle=document.createElement("div");

        sparkle.className="sparkle";

        sparkle.style.left=Math.random()*100+"%";

        sparkle.style.top=Math.random()*100+"%";

        sparkle.style.animationDelay=Math.random()*5+"s";

        document.body.appendChild(sparkle);

    }

}

createSparkles();


// ========================================
// AUTO FLOATING EMOJIS
// ========================================

setInterval(()=>{

    let emoji=document.createElement("div");

    emoji.innerHTML="🎈";

    emoji.style.position="fixed";

    emoji.style.left=Math.random()*100+"vw";

    emoji.style.bottom="-50px";

    emoji.style.fontSize=(25+Math.random()*20)+"px";

    emoji.style.zIndex="999";

    emoji.style.transition="all 8s linear";

    document.body.appendChild(emoji);

    setTimeout(()=>{

        emoji.style.bottom="110vh";

        emoji.style.transform="rotate(360deg)";

        emoji.style.opacity="0";

    },100);

    setTimeout(()=>{

        emoji.remove();

    },8000);

},1500);


// ========================================
// PAGE TITLE ANIMATION
// ========================================

const titles=[

"🎂 Happy Birthday Pattu ❤️",

"🎉 Turning 2 🎈",

"💖 Our Little Princess 👑"

];

let index=0;

setInterval(()=>{

    document.title=titles[index];

    index++;

    if(index>=titles.length){

        index=0;

    }

},2000);


// ========================================
// END
// ========================================