/* =========================
   ELEMENTS
========================= */

const text = " RUKO JARA SABAR KARO ";

const lettersContainer = document.getElementById("letters");
const orbit = document.getElementById("orbit");
const scene1 = document.getElementById("scene1");
const scene2 = document.getElementById("scene2");

const stars = document.getElementById("stars");

const message = document.getElementById("message");
const choices = document.getElementById("choices");
const dontKnow = document.getElementById("dontKnow");
const itsGood = document.getElementById("itsGood");

const shareChoices = document.getElementById("shareChoices");
const wannaShare = document.getElementById("wannaShare");
const noShare = document.getElementById("noShare");

const shareBox = document.getElementById("shareBox");
const wishInput = document.getElementById("wishInput");
const sendWish = document.getElementById("sendWish");

const clickArea = document.getElementById("clickArea");
const clickButton = document.getElementById("clickButton");

const finalScene = document.getElementById("finalScene");
const tunnel = document.getElementById("tunnel");
const birthdayRain = document.getElementById("birthdayRain");
const birthdayMusic =document.getElementById("birthdayMusic");

/* =========================
   CIRCULAR TEXT
========================= */

const radius = 150;

for (let i = 0; i < text.length; i++) {

    const letter = document.createElement("span");

    letter.className = "letter";
    letter.innerText = text[i];

    const angle = (360 / text.length) * i;
    const radians = angle * Math.PI / 180;

    const x = Math.cos(radians) * radius;
    const y = Math.sin(radians) * radius;

    letter.style.transform =
        `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`;

    lettersContainer.appendChild(letter);
}


/* =========================
   CREATE STARS
========================= */

for (let i = 0; i < 180; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
        Math.random() * 1 + "s";

    stars.appendChild(star);
}


/* =========================
   HELPER FUNCTIONS
========================= */

function showMessage(text) {

    message.classList.remove("show");

    setTimeout(function () {

        message.innerHTML = text;
        message.classList.add("show");

    }, 300);
}


function hideAllChoices() {

    choices.classList.remove("show");
    shareChoices.classList.remove("show");
    shareBox.classList.remove("show");
}


/* =========================
   SCENE 1 → SCENE 2
========================= */

let rotations = 0;

orbit.addEventListener(
    "animationiteration",
    function () {

        rotations++;

        if (rotations === 2) {

            orbit.style.animation = "none";

            scene1.style.display = "none";

            setTimeout(function () {

                scene2.style.opacity = "1";

                setTimeout(function () {

                    showMessage(
                        "HEY 😉<br>how's your day?"
                    );

                    setTimeout(function () {

                        choices.classList.add("show");

                    }, 1000);

                }, 3000);

            }, 800);

        }

    }
);


/* =========================
   I DON'T KNOW
========================= */

dontKnow.addEventListener("click", function () {

    hideAllChoices();

    showMessage(
        "Why? Is there something that happened?"
    );

    setTimeout(function () {

        shareChoices.classList.add("show");

    }, 1200);

});


/* =========================
   IT'S GOOD
========================= */

itsGood.addEventListener("click", function () {

    hideAllChoices();

    showMessage(
        "Great...<br>let's try to make it better."
    );

    setTimeout(function () {

        continueToBirthday();

    }, 5000);

});


/* =========================
   WANNA SHARE
========================= */

wannaShare.addEventListener("click", function () {

    shareChoices.classList.remove("show");

    showMessage("You can tell me...");

    setTimeout(function () {

        shareBox.classList.add("show");
        wishInput.focus();

    }, 800);

});


/* =========================
   NO
========================= */

noShare.addEventListener("click", function () {

    shareChoices.classList.remove("show");

    showMessage("Okay.");

    setTimeout(function () {

        continueToBirthday();

    }, 1500);

});


/* =========================
   SEND
========================= */

sendWish.addEventListener("click", function () {

    if (wishInput.value.trim() === "") {

        wishInput.focus();

        return;

    }

    shareBox.classList.remove("show");

    showMessage("Okay.");

    setTimeout(function () {

        continueToBirthday();

    }, 1500);

});


/* =========================
   BIRTHDAY QUESTION
========================= */

function continueToBirthday() {

    hideAllChoices();

    setTimeout(function () {

        showMessage(
            "It's your birthday!!!!...<br>want to make a wish?"
        );

        setTimeout(function () {

            showMessage(
                "Then make a wish yourself."
            );

            setTimeout(function () {

                showMessage(
                    "And if you want to tell the owner about your wish,<br><br>" +
                    "tell him on Snapchat or WhatsApp.<br><br>" +
                    "He is always eager to talk to you."
                );

                setTimeout(function () {

                    clickArea.classList.add("show");

                }, 5000);

            }, 4000);

        }, 4000);

    }, 0);

}


/* =========================
   CREATE HAPPY BIRTHDAY
========================= */

const birthdayLetters = [
    "H", "a", "p", "p", "y",
    "",
    "B", "i", "r", "t", "h", "d", "a", "y"
];


for (let i = 0; i < 30; i++) {

    const column = document.createElement("div");

    column.className = "birthdayColumn";

    column.innerHTML =
        birthdayLetters.join("<br>");

    column.style.left = i *(100/30) + "%";

    column.style.animationDelay =
        Math.random() * -7 + "s";

    birthdayRain.appendChild(column);
}


/* =========================
   FINAL CLICK
========================= */

clickButton.addEventListener("click", function () {

    /* Hide conversation */
    birthdayMusic.play();

    document
        .getElementById("conversation")
        .style.display = "none";


    /* Show black final screen */

    finalScene.classList.add("active");


    /* Start tunnel */

    setTimeout(function () {

        finalScene.classList.add("tunnelActive");

    }, 100);


    /* Tunnel for 5 seconds */

    setTimeout(function () {

        finalScene.classList.remove("tunnelActive");

        tunnel.style.opacity = "0";


        /* Brief black screen */

        setTimeout(function () {

            finalScene.classList.add("showRain");


            /* Yogita appears */

            setTimeout(function () {

                finalScene.classList.add("showYogita");


                /* Yogita disappears */

                setTimeout(function () {

                    finalScene.classList.remove("showYogita");


                    /* Happy Birthday appears */

                    setTimeout(function () {

                        finalScene.classList.add("showHappy");

                    }, 700);

                }, 2000);

            }, 3000);

        }, 500);

    }, 5000);

});