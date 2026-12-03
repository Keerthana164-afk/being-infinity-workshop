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
function showUser(id) {
    curId = id;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = users[id].image;
    userName.textContent = users[id].name;
    userGender.textContent = users[id].gender;
}

function toggleUser() {
    showUser((curId + 1) % users.length);
}

function randomUser() {
    var randomId = Math.floor(Math.random() * users.length);
    showUser(randomId);
}