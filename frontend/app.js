const UserImage = document.querySelector(".user-image");
const toggleBtn = document.querySelector(".toggle");
const toggleRandom = document.querySelector(".toggle-random");
let male=true;
toggleBtn.addEventListener("click",()=>{
    if(male){
        UserImage.src = "../assets/female.png";
        male=false;
    }
    else{
        UserImage.src = "../assets/male.jpg";
        male=true;
    }
});