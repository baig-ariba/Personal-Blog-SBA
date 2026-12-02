let post = document.getElementById('posts');
let newPost = document.getElementById('newPost');
let postTitle = document.getElementById('title');
let postContent = document.getElementById('content');
let pastBlogs = document.getElementById('pastBlogs');
let submitButton = document.getElementById('submitButton');
let titleError = document.getElementById('titleError');
let contentError = document.getElementById('contentError');

let postArray = [];
let postId = 1;
let isEdit = false;

function resetIds(){
    for (let i = 0; i < postArray.length; i++) {
        postArray[i].id = i + 1;
    }
    postId = postArray.length + 1;
    localStorage.setItem("allPosts", JSON.stringify(postArray));
}

function renderPost(postObject) {
    const newBlog = document.createElement("div");
    newBlog.classList.add("oldPosts");
    newBlog.innerHTML = `<h3>${postObject.postTitle}</h3> <p>${postObject.postContent}</p>`;
    const editButton = document.createElement("button");
    editButton.classList.add("editButton");
    editButton.textContent = "Edit Blog";
    const deleteButton = document.createElement("button");
    deleteButton.classList.add("deleteButton");
    deleteButton.textContent = "Delete Blog";
    const editedTag = document.createElement("small");
    editedTag.textContent = "<Edited>";
    const buttonGroup = document.createElement("div");
    buttonGroup.classList.add("buttonGroup");
    buttonGroup.append(editButton, deleteButton);

    if (postObject.isEdited) {
        const titleHeading = newBlog.querySelector("h3");
        titleHeading.appendChild(editedTag);
        newBlog.append(buttonGroup);
    }
    else {
        newBlog.append(buttonGroup);
    }
    pastBlogs.appendChild(newBlog);
    console.log(postArray);
    console.log(pastBlogs);

    editButton.addEventListener("click", () => {
        isEdit = true;
        postTitle.value = postObject.postTitle;
        postContent.value = postObject.postContent;
        for (let i = 0; i < postArray.length; i++) {
            if (postArray[i].id === postObject.id) {
                postArray.splice(i, 1);
                break;
            }
        }
        resetIds();
        newBlog.remove();
        console.log(postArray);
    })

    deleteButton.addEventListener("click", () => {
        for (let i = 0; i < postArray.length; i++) {
            if (postArray[i].id === postObject.id) {
                postArray.splice(i, 1);
            }
        }
        resetIds();
        newBlog.remove();
        console.log(postArray);
    })
}

document.addEventListener("DOMContentLoaded", () => {
    const storedPosts = localStorage.getItem("allPosts");
    if (storedPosts !== null) {
        postArray = JSON.parse(storedPosts);
        resetIds();
        for (let i = 0; i < postArray.length; i++) {
            renderPost(postArray[i]);
        }
    }
});

postTitle.addEventListener('blur', () => {
    if (postTitle.validity.valueMissing) {
        postTitle.setCustomValidity('Blog title is needed to save the blog!');
    }
    else {
        postTitle.setCustomValidity("");
    }
    titleError.textContent = postTitle.validationMessage;
})

postContent.addEventListener('blur', () => {
    if (postContent.validity.valueMissing) {
        postContent.setCustomValidity('Blog Content is needed to save the blog!');
    }
    else {
        postContent.setCustomValidity("");
    }
    contentError.textContent = postContent.validationMessage;
})

submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    if (postTitle.validity.valueMissing) {
        postTitle.setCustomValidity('Blog title is needed to save the blog!');
        titleError.textContent = postTitle.validationMessage;
        return;
    }
    else if (postContent.validity.valueMissing) {
        postContent.setCustomValidity('Blog Content is needed to save the blog!');
        contentError.textContent = postContent.validationMessage;
        return;
    }
    else {
        postTitle.setCustomValidity("");
        postContent.setCustomValidity("");
        titleError.textContent = postTitle.validationMessage;
        contentError.textContent = postContent.validationMessage;
    }

    let postObject = {
        id: postId,
        postTitle: postTitle.value.toUpperCase(),
        postContent: postContent.value,
        timeStamp: new Date(),
        isEdited: isEdit,
    }
    postId++;
    isEdit = false;

    console.log(postObject);
    postArray.push(postObject);
    renderPost(postObject);
    resetIds();
    
    alert("Blog posted sucessfully!");
    newPost.reset();
})