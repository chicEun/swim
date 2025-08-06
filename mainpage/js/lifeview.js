const commentRow = document.querySelector(".comment-row");
const contentForm = document.querySelector("#content");
const input = document.querySelector(".input");

// 페이지 로드 시 localStorage에서 불러오기
window.addEventListener("DOMContentLoaded", loadComments);

function loadComments() {
    const saved = JSON.parse(localStorage.getItem("comments")) || [];
    commentRow.innerHTML = "";
    saved.forEach(({ text, date }) => {
        addCommentElement(text, date);
    });
}

function addCommentElement(text, date) {
    const commentDiv = document.createElement("div");
    commentDiv.classList.add("comment-row-list");
    commentDiv.innerHTML = `
        <div class="comment-content">${text}</div>
        <div class="comment-right">
            <div class="comment-date">${date}</div>
            <button class="delete-btn">삭제</button>
        </div>
    `;
    // 삭제 이벤트
    commentDiv.querySelector(".delete-btn").addEventListener("click", function () {
        commentDiv.remove();
        saveComments();
    });
    commentRow.appendChild(commentDiv);
}

contentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const commentText = input.value.trim();
    if (!commentText) return;

    const today = new Date();
    const formattedDate = today.getFullYear() + "." +
        String(today.getMonth() + 1).padStart(2, '0') + "." +
        String(today.getDate()).padStart(2, '0');

    addCommentElement(commentText, formattedDate);
    saveComments();
    input.value = "";
});

function saveComments() {
    const allComments = [];
    document.querySelectorAll(".comment-row-list").forEach(comment => {
        allComments.push({
            text: comment.querySelector(".comment-content").innerText,
            date: comment.querySelector(".comment-date").innerText
        });
    });
    localStorage.setItem("comments", JSON.stringify(allComments));
}
