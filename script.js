
const magiePhys = document.getElementById('magie-phys');
const statADBase = document.getElementById('stat-ad-base');
const statINTBase = document.getElementById('stat-int-base');

statADBase.addEventListener('input', function (event){
        
        temp = (+event.target.value+ +statINTBase.value)/2;
        console.log(temp);
        magiePhys.value = temp;
});



/*
magie-phys

stat-ad-base
stat-int-base

*/