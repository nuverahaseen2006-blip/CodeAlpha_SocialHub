function createPost() {
    let input = document.getElementById("postInput");
    let postArea = document.getElementById("postArea");

    if(input.value.trim() == ""){
        alert("Please write something!");
        return;
    }

    let post = document.createElement("div");

    post.innerHTML = `
    <hr>
    <h3>👩 Ava</h3>

    <p>${input.value}</p>

    <button onclick="likePost(this)">
    ❤️ Like (<span>0</span>)
    </button>

    <button onclick="commentPost(this)">
    💬 Comment
    </button>

    <div></div>

    <hr>
    `;

    postArea.prepend(post);

    input.value = "";
}

function likePost(button){
    let count = button.querySelector("span");
    count.innerText = Number(count.innerText) + 1;
}

function commentPost(button){

    let comment = prompt("Write your comment:");

    if(comment == null || comment == ""){
        return;
    }

    let area = button.nextElementSibling;

    area.innerHTML += "<p>💬 " + comment + "</p>";
}
function followUser(button){

    let followers = document.getElementById("followers");

    if(button.innerText=="Follow"){

        button.innerText="Following";

        followers.innerText="Followers: 121";

    }

    else{

        button.innerText="Follow";

        followers.innerText="Followers: 120";

    }

}
async function registerUser() {

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            username: username,
            email: email,
            password: password
        })
    });

    const data = await response.json();

    alert(data.message);
}
async function loginUser() {

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if(email === "" || password === ""){
        alert("Please fill all fields!");
        return;
    }

    alert("Login Successful!");

    window.location.href = "feed.html";

}