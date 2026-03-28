const mybtn=document.querySelector('#btn');
const box = document.querySelector('.box');
mybtn.addEventListener('click', function(){
     box.style.backgroundColor = 'pink';
     setTimeout(function(){
          window.location.href = 'https://vd0511.github.io/portfolio/'
     },2000)
    
});

     
