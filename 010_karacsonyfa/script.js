// 3. Keresd meg a színválasztót, a hat díszhelyet, a fát és a kapcsolót.
const szín = document.querySelector('#szín')
const kapcsolo = document.querySelector('#kapcsolo')
const fa = document.querySelector('#fa')
//console.log(szín, kapcsolo, fa)

const helyek = document.querySelectorAll('.hely')
//console.log(helyek)


// 4. Minden díszhelyhez rendelj kattintási eseménykezelőt.

helyek.forEach((hely) => {
    console.log(hely)
    hely.addEventListener('click', () => {
        //console.log('asd')
        hely.style.background = szín.value
        hely.classList.add("dísz")
    })
})



// 5. Kattintásra kapcsold át a fényfüzért, és frissítsd a gomb feliratát.
kapcsolo.addEventListener('click', () => {
    const vilagit = fa.classList.toggle('vilagit')

    if(vilagit) {
        kapcsolo.textContent = 'Fényfüzér kikapcsolása'
        
    }
    else{
        kapcsolo.textContent ='fényfüzér bepakcsolása'
    }
})