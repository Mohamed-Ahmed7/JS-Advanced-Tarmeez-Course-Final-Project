const baseUrl = "https://tarmeezacademy.com/api/v1";
let postsContainer = document.querySelector(".posts");
setupUI();
function getPosts() {
  axios
    .get(`${baseUrl}/posts`)
    .then((response) => {
      postsContainer.innerHTML = "";
      renderPosts(response.data.data);
    })
    .catch((error) => console.log(error));
}
getPosts();
function renderPosts(posts) {
  postsContainer.innerHTML += posts
    .map((post) => {
      return `
         <!-- Post -->
        <div class="card shadow-sm mb-5">
        <div class="card-header">
        <img
        class="rounded-circle border border-2"
        src="${
          typeof post.author.profile_image === "string"
            ? post.author.profile_image
            : "./placeholders/1.png"
        }"
        onerror="this.onerror=null; this.src='./placeholders/1.png';"
        alt="profile-Img"
        />
        <b class="ms-2">${post.author.username || "Mohamed"}</b>
        </div>
        <div class="card-body">
      <img class="img-fluid" src="${
        typeof post.image === "string" ? post.image : "./placeholders/1.jpeg"
      }"
        onerror="this.onerror=null; this.src='./placeholders/1.jpeg';"
        alt="Post-Img" />
        <h6 class="text-secondary my-2">${post.created_at}</h6>
        <h5>${post.title || "Post Title"}</h5>
        <p>${post.body || "Post Body"}</p>
        <div id="post-tags">
              ${showTags(post)}
          </div>
        <hr class="mb-1" />
        <div class="d-flex justify-content-between">
        <div
            class="like-btn flex-grow-1 p-1 text-center rounded"
            onClick = "toggleLike(this)">
            <i class="bi bi-hand-thumbs-up like-icon"></i>
            <span class="ms-1">Like</span>
        </div>
        <div class="comment-btn flex-grow-1 p-1 text-center rounded">
           <i class="bi bi-chat"></i>
            <span class="ms-1">(${post.comments_count || 0}) Comments</span>
        </div>
        <div class="share-btn flex-grow-1 p-1 text-center rounded">
          <i class="bi bi-share"></i>
            <span class="ms-1">Share</span>
          </div>
          </div>
        </div>
      </div>
        <!-- Post -->
       `;
    })
    .join("");
}
function showTags(post) {
  return post.tags
    .map((tag) => {
      return ` <span class="tag bg-secondary text-white px-3 py-1 d-inline-block rounded fw-medium">
        ${tag.name}
      </span>`;
    })
    .join("");
}

function toggleLike(likeBtn) {
  likeBtn.classList.toggle("text-primary");
  let likeIcon = likeBtn.querySelector(".like-icon");
  if (likeIcon.classList.contains("bi-hand-thumbs-up")) {
    likeIcon.classList.remove("bi-hand-thumbs-up");
    likeIcon.classList.add("bi-hand-thumbs-up-fill");
  } else {
    likeIcon.classList.add("bi-hand-thumbs-up");
    likeIcon.classList.remove("bi-hand-thumbs-up-fill");
  }
}

function loginBtnClicked() {
  const username = document.getElementById("username-input").value;
  const password = document.getElementById("password-input").value;
  const params = {
    username: username,
    password: password,
  };

  axios
    .post(`${baseUrl}/login`, params)
    .then((response) => {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      const loginModal = document.getElementById("login-modal");
      const loginModalInstance = bootstrap.Modal.getInstance(loginModal);
      loginModalInstance.hide();
      setupUI();
      showAlert("Logged In Successfully", "success");
      closeAlert(3000);
    })
    .catch((error) => {
      showAlert(
        error.response.data.message,
        "danger",
        "bi-exclamation-triangle-fill"
      );
      closeAlert(5000);
    });
}
function registerBtnClicked() {
  const name = document.getElementById("register-name-input").value;
  const username = document.getElementById("register-username-input").value;
  const email = document.getElementById("register-email-input").value;
  const password = document.getElementById("register-password-input").value;
  const params = {
    name: name,
    username: username,
    email: email,
    password: password,
  };
  axios
    .post(`${baseUrl}/register`, params)
    .then((response) => {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      const registerModal = document.getElementById("register-modal");
      const registerModalInstance = bootstrap.Modal.getInstance(registerModal);
      registerModalInstance.hide();
      setupUI();
      showAlert("Register Successfully", "success", "bi-check-circle-fill");
      closeAlert(3000);
    })
    .catch((error) => {
      let message = error.response.data.message;
      showAlert(message, "danger", "bi-exclamation-triangle-fill");
      closeAlert(5000);
    });
}

function logoutUser() {
  Swal.fire({
    title: "Are you sure?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#198754",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, I Want To Logout",
    showCloseButton: true,
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setupUI();
      showAlert("Logged Out Successfully", "success", "bi-check-circle-fill");
      closeAlert(3000);
    }
  });
}
// Show Alert
const successAlert = document.getElementById("success-alert");
function showAlert(message, type, classIcon) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = [
    `<div class="alert alert-${type} alert-dismissible" role="alert">`,
    ` <i class="bi ${classIcon} me-2 fs-5"></i>`,
    `   <span>${message}</span>`,
    '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
    "</div>",
  ].join("");
  successAlert.append(wrapper);
  successAlert.classList.add("show");
}
// Close Alert Automatically
function closeAlert(time) {
  setTimeout(() => {
    successAlert.classList.remove("show");
    successAlert.innerHTML = "";
  }, time);
}
function setupUI(response) {
  const token = localStorage.getItem("token");
  const loginBtn = document.getElementById("login-btn");
  const registerBtn = document.getElementById("register-btn");
  const logoutBtn = document.getElementById("logout-btn");
  if (token) {
    loginBtn.classList.add("d-none");
    registerBtn.classList.add("d-none");
    logoutBtn.classList.remove("d-none");
  } else {
    loginBtn.classList.remove("d-none");
    registerBtn.classList.remove("d-none");
    logoutBtn.classList.add("d-none");
  }
}
