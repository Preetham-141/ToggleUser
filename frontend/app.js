const UserImage = document.querySelector(".user-image");
const userName = document.querySelector(".name");
const gender = document.querySelector(".gender");
const toggleBtn = document.querySelector(".toggle");
const toggleRandom = document.querySelector(".toggle-random");
let male=true;
toggleBtn.addEventListener("click",()=>{
    if(male){
        UserImage.src = "../assets/female.png";
        userName.innerHTML="Name: Jessy";
        gender.innerHTML="Gender: Female";
        male=false;
    }
    else{
        UserImage.src = "../assets/male.jpg";
        userName.innerHTML="Name: James";
        gender.innerHTML="ender: Male";
        male=true;
    }
});