let btn = document.querySelector('.btn');
let main = document.querySelector('main')

btn.addEventListener('click', function(){
    let x = Math.floor(Math.random()*101);
    let y = Math.floor(Math.random()*101);
    let r = Math.floor(Math.random()*361);

    let c1 = Math.floor(Math.random()*256);
    let c2 = Math.floor(Math.random()*256);
    let c3 = Math.floor(Math.random()*256);

    let div = document.createElement('div');
    div.style.width = '50px'
    div.style.height ='50px'
    div.style.position = 'absolute'

    div.style.backgroundColor = `rgb(${c1},${c2},${c3})`
    div.style.left = x +'%';
    div.style.top = y +'%';
    div.style.rotate = r+'deg'
    
    main.appendChild(div);

});