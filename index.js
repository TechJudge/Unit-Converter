//1 meter = 3.281 feet
//1 liter = 0.264 gallon
//1 kilogram = 2.204 pound

let input = 0
const meters = 3.281
const liters = 0.264
const kilograms = 2.204
const convertBtn = document.getElementById("convert-btn")
let inputEl = document.getElementById("input-el")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")

//KEEP!! THIS WORKS!!
//button click listener
convertBtn.addEventListener("click", function() {
 input = inputEl.value
 inputEl.value = ""
 
//call individual functions
renderLength()
renderVolume()
renderMass()
})

//function length
function renderLength(){
     let length1 = (input*meters).toFixed(3)
     let length2 = (meters/input).toFixed(3)
     lengthEl.innerHTML = `${input} meters = ${length2} feet | ${length1}feet = ${input} meters`
}

//function volume
function renderVolume(){
    let volume1 = (input*liters).toFixed(3)
    let volume2 = (liters/input).toFixed(3)
    volumeEl.innerHTML = `${input} liters = ${volume2} gallons | ${volume1} gallons = ${input} liters`
}

//function mass
function renderMass(){
    let mass1 = (input*kilograms).toFixed(3)
    let mass2 = (kilograms/input).toFixed(3)
    massEl.innerHTML = `${mass1} kilograms = ${input} pounds | ${input} pounds = ${mass2} kilograms`
}

   
   




