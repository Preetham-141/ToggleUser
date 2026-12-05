const UserImage = document.querySelector(".user-image");
const userName = document.querySelector(".name");
const gender = document.querySelector(".gender");
const toggleBtn = document.querySelector(".toggle");
const toggleRandom = document.querySelector(".toggle-random");
let male=true;
UserImage.src = "https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg";
toggleBtn.addEventListener("click",()=>{
    if(male){
        UserImage.src = "https://img.magnific.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-46979.jpg?semt=ais_hybrid&w=740&q=80";
        userName.innerHTML="Name: Jessy";
        gender.innerHTML="Gender: Female";
        male=false;
    }
    else{
        UserImage.src = "https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg";
        userName.innerHTML="Name: James";
        gender.innerHTML="Gender: Male";
        male=true;
    }
});