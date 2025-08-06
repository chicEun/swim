const content = document.querySelector("#content");
const commentRow = document.querySelector(".comment-row");
const input = document.querySelector(".input");

const list = [];

/*
    <div class="commnet-content">
        <div class=""> id </div>
        <div class=""> date </div>
        <div class=""> comment </div>
        <div class=""> delete </div>
    </div>
*/
   
const drawing = () => {
    commentRow.innerHTML = "";

    for(let i = 0 ; i < list.length; i++ ) {
        const listDiv = document.createElement("div");
        const commentId = document.createElement("div");
        const commentContent = document.createElement("div");
        const commentDate = document.createElement("div");
        const commentTitle = document.createElement("div");
        const deleteBtn = document.createElement("div");

        listDiv.append(commentId);
        listDiv.append(commentContent);
        listDiv.append(commentDate);

        listDiv.setAttribute('class', 'comment-row-list');
        listDiv.setAttribute('id', `${i}`);
        commentId.setAttribute("class", "comment-id");
        commentContent.setAttribute("class", "comment-content");
        commentDate.setAttribute("class", "comment-date");

        commentContent.append(commentTitle);
        commentContent.append(deleteBtn);

        commentTitle.innerHTML = list[i].content;
        deleteBtn.innerHTML = "";

        commentId.innerHTML = list[i].userId;
        commentDate.innerHTML = list[i].date;

        commentRow.append(listDiv);
        console.log(list);

        
        
    }
}

const createComment =(e) => {
    e.preventDefault();
    console.log(input.value); // 속성값에 접근해서 값을 가져옴

    const user = {
        userId: "ddd",
        content: input.value,
        date: "2024-12-10"
    }
    console.log(user);    

    list.push(user)
    console.log(list);    
    drawing();

}


content.addEventListener("submit", createComment );
// console.log(input.value);


// content.addEventListener("submit", drawing);


// console.log(e.target.children[0].value);
// // console.log(input.value);

// const commentRowList = document.createElement("div");
// commentRowList.setAttribute("class", "comment-row-list");
// commentRowList.innerHTML = e.target.children[0].value;
// commentRow.append(commentRowList)

// e.preventDefault();

// console.log(e.target.children[0].value);
// // console.log(input.value);

// const commentRowList = document.createElement("div");
// commentRowList.setAttribute("class", "comment-row-list");
// commentRowList.innerHTML = e.target.children[0].value;
// commentRow.append(commentRowList)