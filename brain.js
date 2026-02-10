function createstars(){
    let starscont=document.getElementById('stars');
    let windowwidth= window.innerWidth;
    let windowHeight=window.innerHeight;
    for(i=0;i<100;i++){
        let star = document.createElement('div')
        star.className='star';
        star.style.left =`${Math.random() * windowwidth}px`;
        star.style.top=`${Math.random() * windowHeight}px`;
        starscont.appendChild(star);
    }
}
window.addEventListener('load',createstars)

// let burgerimg = document.querySelectorAll('.burger img');
// let burgertoggle=document.querySelector('.burger-toggle img');
// let currentIndex=0
// burgertoggle[currentIndex].classList.add('active')

// burgerimg.forEach((img,index) => {
//     img.addEventListener('click',()=>{
//     burgertoggle.forEach(toggleImg=>toggleImg.classList.remove('active'));
//     burgertoggle[currentIndex].classList.add('active');
//     burgertoggle[currentIndex].src=burgertoggle[index].src;
//     currentIndex = (currentIndex + 1)% burgertoggle.length;
//     });
// });

// let burgerimg = document.querySelectorAll('.burger img');
// let toggleImg = document.querySelector('.burger-toggle img');

// burgerimg.forEach((img) => {
//     img.addEventListener('click', () => {
//         toggleImg.src = img.src;
//         toggleImg.classList.add('active');
//     });
// });

window.addEventListener('load', () => {
    // createstars(); // only if function exists
});

let burgerimg = document.querySelectorAll('.burger img');
let burgertoggle = document.querySelectorAll('.burger-toggle img');

let currentIndex = 0;
burgertoggle[currentIndex].classList.add('active');

burgerimg.forEach((img, index) => {
    img.addEventListener('click', () => {

        // remove active from all
        burgertoggle.forEach(toggleImg =>
            toggleImg.classList.remove('active')
        );

        // set clicked one active
        currentIndex = index;
        burgertoggle[currentIndex].classList.add('active');
    });
});
