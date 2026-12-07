const messageBox = document.querySelector('#messageBox')
const messageButton = document.querySelector('#messageButton')
//console.log(messageBox.textContent, messageButton)
let messages = []

window.addEventListener('DOMContentLoaded', uzikBetoltese)
messageButton.addEventListener('click', ujUzenet)

function ujUzenet() {
    //console.log('ráklikkeltél a gombra')
    const veletlen = Math.floor(Math.random() * messages.length)
    //console.log(veletlen)
    messageBox.textContent = messages[veletlen]
}

async function uzikBetoltese() {
    //console.log('ez egy aszinkron függvény')
    try {
        const res = await fetch('./uzik.csv')
        //console.log(res)
        const uzikText = await res.text()
        //console.log(typeof(uzikText))
        //console.log(uzikText)
        messages = uzikText.split('\n').map((sor) => sor.trim())
        
    } catch (error) {
        console.log(err)
    }
}