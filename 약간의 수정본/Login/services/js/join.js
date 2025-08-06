const details = document.querySelector(".details")

function userMake (e) {
    e.preventDefault();
    console.log(e.target);
    const {userId, userPw, userName,userNumber} = e.target
    // console.log(userId.value);

    const nickName = userId.value;
    const passWord =  userPw.value;
    const userValue  = userName.value;
    const number = userNumber.value;

    const users= JSON.parse(localStorage.getItem("users")) || [];

    users.push ({
        userId: nickName,
        userPw: passWord,
        userName: userValue,
        userNumber: number
    })
    localStorage.setItem("users", JSON.stringify(users));
}

details.addEventListener("submit", userMake);