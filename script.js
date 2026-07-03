const navBarClosed = document.getElementById("nav-bar-closed");
const navBarOpen = document.getElementById("nav-bar-open");

const closedBtn = document.getElementById("btn-close");
const openBtn = document.getElementById("btn-open");

const pageBtn = document.querySelectorAll("[data-page-btn]");
const pages = document.querySelectorAll("[data-page]");

const colorBtn = document.querySelectorAll("[data-btn-color]");
const colorImg = document.querySelectorAll("[data-color]")

colorBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        console.log(btn.dataset.btnColor);
        colorImg.forEach((images) => {
            console.log(images.dataset.color);
            if (images.dataset.color === btn.dataset.btnColor) {
                images.classList.add("active");
            }
            else {
                images.classList.remove("active");
            }
        })
    })
})

openBtn.addEventListener("click", () => {
    navBarOpen.classList.add("active");
    navBarClosed.classList.remove("active");
})

closedBtn.addEventListener("click", () => {
    navBarOpen.classList.remove("active");
    navBarClosed.classList.add("active");
})

pageBtn.forEach((btn) => {
    btn.addEventListener("click", () => {
        pages.forEach((page) => {
            if (page.dataset.page === btn.dataset.pageBtn) {
                page.classList.add("active");
            } else {
                page.classList.remove("active");
            }
        });
        navBarOpen.classList.remove("active");
        navBarClosed.classList.add("active");
    });
});
