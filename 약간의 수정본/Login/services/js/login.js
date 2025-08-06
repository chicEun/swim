const dataForm = document.querySelector("#dataForm");
const userId = document.querySelector("#userId");
const userPw = document.querySelector("#userPw");


function loginInfor (e) {
    e.preventDefault();
    console.log(e.target);
    const users= JSON.parse(localStorage.getItem("users")) || [];
    console.log

    const value = {
        userId: "",
        userPw: ""
    }
    if(userId.value === "") {
        alert("아이디가 입력되지 않았습니다.");
        return;
    }
    if(userPw.value === ""){
        alert("비밀번호가 입력되지않았습니다");
        return;
    }

    for(let i = 0; i < users.length; i++) {
        if(userId.value === users[i].userId && userPw.value === users[i].userPw){
            location.href = `/mainpage/html/mainpage.html?userId=${users[i].userId}`;
            console.log(users[i].userId);
            
            return;
        }
    } 
   
    alert("아이디 및 비밀번호가 틀렸습니다 다시 확인해주세요.")

    // localStorage.getItem("users",JSON.stringify(users));
}

dataForm.addEventListener("submit", loginInfor)
