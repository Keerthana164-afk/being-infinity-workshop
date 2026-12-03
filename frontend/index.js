//alert("Hello from the frontend!");
var users = [
    {
        "name": "John Doe",
        "gender": "Male",
        "image":"john.png"
    },
    {
        "name": "Jane Doe",
        "gender": "Female",
        "image":"jane.png"
    }
]


var curId=0;

function toggleUser(id){
    curId=id;
    curId = (curId + 1) % users.length;
    var userImage = docuement.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    
    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

