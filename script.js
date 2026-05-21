   const PlayButton = document.getElementById('playButton')
   const BestRecord = document.getElementById("bestRecord")
   const NewPlayText = document.getElementById("startText")
   const ClickButton = document.getElementById("ClickButton")
   const ClicksChek = document.getElementById("ClicksChek")
   const MenuButton = document.getElementById("MenuButton")

   const ClickSaund = new Audio("Click.mp3")
   const TenClick = new Audio("10ClickSound.mp3")
   const FiftyClick = new Audio("50Click.mp3")
   const MenuSaund = new Audio("MenuSound.mp3")
   const SeventySound = new Audio("70Clics.mp3")
   const FrightenFif = new Audio("Frighten5.mp3")
   const ScrimerSound1 = new Audio("Scrimer.mp3")

ClickButton.style.display = "none"
ClicksChek.style.display = "none"
MenuButton.style.display = "none"
ClickButton.style.boxShadow = "0px 0px 0px #ad0707"

 let record = 0
 let NumderBeestRecord = 0
 let Frighten = 0

MenuButton.addEventListener("click", () => {
    if (Frighten < 5) {
    MenuSaund.play()
MenuButton.style.display = "none"

           PlayButton.style.display = "block"
NewPlayText.style.display = "block"
BestRecord.style.display = "block"

ClickButton.style.display = "none"
ClicksChek.style.display = "none"
if (record > NumderBeestRecord) {
    NumderBeestRecord = record
BestRecord.textContent = "beast record: " + record
}
record = 0  
ClicksChek.textContent = "Clicks: " + record
    }
    else {
        ClickButton.style.display = "none"
ClicksChek.style.display = "none"
NewPlayText.style.display = "none"
BestRecord.style.display = "none"
MenuButton.style.display = "none"
FrightenFif.play()
setTimeout(() => {
ScrimerSound1.play()
}, 6000)
    } 
})

    PlayButton.addEventListener('click', () => {
        PlayButton.style.display = "none"
NewPlayText.style.display = "none"
BestRecord.style.display = "none"

MenuButton.style.display = "block"
ClickButton.style.display = "block"
ClicksChek.style.display = "block"
         });

         ClickButton.addEventListener("click", () => {
            ClickSaund.play()

            if (record % 10 === 0 && record !==0) {
TenClick.play()
            }
            if (record % 12 === 0 && record !==0) {
FiftyClick.play()
            }
            if (record % 1 === 0 && record !==0) {
                Frighten = Frighten + 1
                SeventySound.play()
                if (Frighten === 1) {
                document.body.style.backgroundColor = "#000000"
                MenuButton.style.display = "none"
                 ClickButton.style.boxShadow = "0px 0px 100px #ffffff"
                }
                if (Frighten === 2) {
                    ClickButton.style.color = "#ff0000"
                }
                if (Frighten === 3) {
                     ClickButton.style.backgroundColor = "#ac0707"
                     ClickButton.style.boxShadow = "0px 0px 100px #ad0707"
                }
                if (Frighten === 4) {
ClicksChek.style.color = "#ac0707"
                }
                if (Frighten === 5) {
MenuButton.style.display = "block"
MenuButton.style.backgroundColor = "#ad0707"
MenuButton.style.color = "#5e0303"
                              }
            }
 record = record + 1

const randomPointTop = window.innerHeight - ClickButton.offsetWidth;
const randomPointLeft = window.innerWidth - ClickButton.offsetWidth

const randomTop =  Math.floor(Math.random() * randomPointTop);
const randomLeft = Math.floor(Math.random() * randomPointLeft);

ClickButton.style.top = randomTop + "px"
ClickButton.style.left = randomLeft + "px"

ClicksChek.textContent = "Clicks: " + record

         })
         