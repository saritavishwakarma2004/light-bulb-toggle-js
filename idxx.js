const bulb = document.querySelector(".bulb");
const btn = document.querySelector("button");


// let flag = true;

// btn.addEventListener('click',() => {
//     if(flag){
//     bulb.style.backgroundColor = 'yellow';
//     btn.textContent = 'off';
//     flag = false;
//     }
//     else{
//         bulb.style.backgroundColor = 'transparent';
//         btn.textContent = 'on';
//         flag = true;
//     }
// });


// using class

btn.addEventListener('click' ,() => {
    // bulb.classList.add('lightup');
    if(bulb.classList.toggle('lightup')){
        btn.textContent = 'off';
    }
    else{
        btn.textContent = 'on';
    }
});
