const text = "Dinda Sabda Panungtun";

let i = 0;

function ketik(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(ketik,100);

    }

}

window.onload = ketik;



//================ NAVBAR =================//

window.addEventListener("scroll",function(){

    const header=document.querySelector("header");

    if(window.scrollY>50){

        header.style.background="#0056d6";

    }

    else{

        header.style.background="#0d6efd";

    }

});



//================ ANIMASI SCROLL =================//

const hidden=document.querySelectorAll(".hidden");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hidden.forEach((el)=>observer.observe(el));



//================ BACK TO TOP =================//

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

if(document.body.scrollTop>300 || document.documentElement.scrollTop>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}