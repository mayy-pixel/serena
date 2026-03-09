let foto = document.querySelectorAll(".foto");

window.addEventListener("scroll", function(){

foto.forEach(function(item){

let posisi = item.getBoundingClientRect().top;
let layar = window.innerHeight;

if(posisi < layar - 100){
item.classList.add("muncul");
}

});

});
