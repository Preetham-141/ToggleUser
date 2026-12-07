const UserImage = document.querySelector(".user-image");
const userName = document.querySelector(".name");
const gender = document.querySelector(".gender");
const toggleBtn = document.querySelector(".toggle");
const toggleRandom = document.querySelector(".toggle-random");

let users =[
    {
        "id":1,
        "name":"James",
        "image":"https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg",
        "gender":"Male"
    },
    {   
        "id":2,
        "name":"Jessy",
        "image":"https://img.magnific.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-46979.jpg?semt=ais_hybrid&w=740&q=80",
        "gender":"Female"
    }
];

let currID = 0;
let userID=3;

UserImage.src = users[currID].image;
userName.innerHTML = users[currID].name;
gender.innerHTML = users[currID].gender;

toggleBtn.addEventListener("click",()=>{

    currID = (currID+1)%users.length;

    UserImage.src = users[currID].image;
    userName.innerHTML = users[currID].name;
    gender.innerHTML = users[currID].gender;
});


toggleRandom.addEventListener("click",()=>{

    const url = "https://randomuser.me/api";

    fetch(url)
        .then((response)=> {return response.json();})
        .then((data)=>{
            users.push(
                {   
                    "id": userID,
                    "name":data.results[0].name.first+" "+data.results[0].name.last,
                    "image": data.results[0].picture.large,
                    "gender": data.results[0].gender
                }
            );
             
            currID = users.length - 1;
            userID++;

            UserImage.src = users[currID].image;
            userName.innerHTML = users[currID].name;
            gender.innerHTML = users[currID].gender;
        });

});