// // ruifeng-lin 

// // ruifenglin

// // ruifeng lin


// // incorrect camelCase
// function loadbutton(){}

// // correct camelCase
// function loadbutton(){}


// // * cmd/ctrl + shift + i


// // print hello in the console
// console.log('hello')

// //assign a value to a new variable
// let blahblahblah = 4

// // how do i print blahblahblah to the console?
// console.log(blahblahblah)

// // make a if statement
// // check if blahblahblah is equal to 4
// if (blahblahblah == 6){
//     // if blahblahblah (4) is equal to 6
//     // do this thing
//     console.log("it equal four")
// } else {
//     // if blahblahblah (4) is not equal to 6
//     // do this thing
//     console.log ('blahblahblah is not equal to 6')
// }



// if (blahblahblah  > 2){
//     console.log ('blahblahblah is bigger than 2')
// }


// let counter = 0

// document.addEventListener('keydown',(event) => {
//     //print the data from the key event
//      console.log(event.key)
//      if (event.key == ' '){
        
//         if(counter == 4){
//             console.log ('yay')
//         }

//         // add 1 to our counter's value
//         counter = counter +1
//         console.log(counter)

//      }
// })

// document.querySelector('button').addEventListener('click', () => {
//     console.log('button clicked')
// })



// make the button move when the mouse gets close
document.querySelector('#moveButton')

.addEventListener('mouseover', () => {

    // move the button to a random horizontal position
    document.querySelector('#moveButton').style.position = 'absolute'

    document.querySelector('#moveButton').style.left =
        Math.random() * 500 + 'px'

})

// find the text element
const textInput = document.querySelector('#textInput')

// replace whatever the user types
textInput.addEventListener('input', () => {

    // force the input to say "nope"
    textInput.value = 'You cannot do anything'

})

// find the checkbox
const checkBox = document.querySelector('#checkBox')

// uncheck the box when clicked
checkBox.addEventListener('click', () => {

    checkBox.checked = false

    // change the page colour
    document.body.style.backgroundColor = 'black'

})


// find the slider element
const slider = document.querySelector('#volumeSlider')
// when user moves slider
slider.addEventListener('input', () => {

    // slider secretly controls font size
    document.body.style.fontSize = slider.value + 'px'

})

// find yes-no menu
const menu = document.querySelector('#choiceMenu')

// when user changes selection
menu.addEventListener('change', () => {

    if (menu.value === 'Yes') {
        menu.value = 'No'
    } 
    else if (menu.value === 'No') {
        menu.value = 'Yes'
    } 
    else {
        menu.value = 'Yes'
    }

})

const button = document.querySelector('#moveButton')

// escape behavior
button.addEventListener('mouseover', () => {
    button.style.position = 'absolute'
    button.style.left = Math.random() * 500 + 'px'
    button.style.top = Math.random() * 300 + 'px'
})

// vanish behavior
button.addEventListener('click', () => {
    setTimeout(() => {
        button.style.display = 'none'
    }, 500)
})




// find the title
const title = document.querySelector('#title')

// fake messages
const messages = [
    'Everything is fine 🙂',
    'Do not trust this page 😈',
    'Nothing works correctly',
    'You clicked the wrong thing',
    'The interface is lying'
]

// change title every second
setInterval(() => {

    // random message
    const randomIndex =
        Math.floor(Math.random() * messages.length)

    title.innerText = messages[randomIndex]

}, 1000)