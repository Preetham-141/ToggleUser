const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

const PORT = process.env.PORT || 8080;

const users = [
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

let userID=3;

app.listen(PORT , ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});

app.use(express.static("frontend"));



app.get("/api/users",(req,res)=>{
    // if(users.length == 0){
    //     return res.status(200).json({
    //         "message":"No users found"
    //     });
    // }
    res.status(200).json(users);
});

// const getRandomUser = async ()=>{

//     try{
//         const res = await fetch("https://randomuser.me/api");
//         const data= await res.json();
//         const ru = data.results[0];
    
//         const user = {
//             "id": userID++,
//             "name": ru.name.first+" "+ru.name.last,
//             "image":ru.picture.large,
//             "gender":ru.gender
//         }

//         return user;
//     }
//     catch(e){
//         console.log(e);
//     }

// }
    


app.get("/api/users/randomuser",async (req,res)=>{

    // try{
    //     const randomUser = await getRandomUser();
    //     users.push(randomUser);   
    //     res.status(200).json(randomUser);
    // }
    // catch(e){
    //     console.log(e);
    // }
    const id = Math.floor(Math.random()*users.length);
    res.status(200).json(users[id]);

});

app.get("/api/users/:id",(req,res)=>{

    const userID = Number(req.params.id);
    
    const index = users.findIndex(user => user.id === userID);

    if(index == -1) return res.status(404).json({
        "Message":"User not found"
    });

    res.status(200).json(users[index]);
});




app.post("/api/users",(req,res)=>{

    if(!req.body.name){
        return res.status(400).json({
            "Message":"Name is required"
        });
    }

    if(!req.body.image){
        return res.status(400).json({
            "Message":"Image is required"
        });
    }

    if(!req.body.gender){
        return res.status(400).json({
            "Message":"Gender is required"
        });
    }

    const newUser = {
        "id":userID++,
        "name":req.body.name,
        "image":req.body.image,
        "gender":req.body.gender
    }

    users.push(newUser);


    res.status(200).json({
        "Message":"User added successfully",
        newUser
    });

});


app.patch("/api/users/:id",(req,res)=>{

    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if(index == -1) {
       return res.status(404).json({"Message":"User not found"});
    }

    users[index] = {
        ...users[index],
        ...req.body
    }

    res.status(200).json(
        users[index]
    );

});


app.delete("/api/users/:id",(req,res)=>{

    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if(index == -1) {
       return res.status(404).json({"Message":"User not found"});
    }

    const deleted = users[index];

    users.splice(index,1);

    res.status(200).json({
        "Message":"Deleted successfully",
        deleted
    });

});