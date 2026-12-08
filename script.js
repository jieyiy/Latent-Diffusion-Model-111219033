
function showVerification() {

    const result = document.getElementById("verifiedContent");

    result.style.display = "block";

    // 點擊後隱藏查證按鈕
    document.querySelector(".search-button").style.display = "none";

}

// 左側快速導覽
const sections = document.querySelectorAll(".section[id]");
const navItems = document.querySelectorAll(".nav-item");

function updateNavigation() {

    let current = "";

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top <= 200) {
            current = section.id;
        }
    });

    navItems.forEach(item => {

        if (item.getAttribute("href") === "#" + current) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }

    });
}

window.addEventListener("scroll", updateNavigation);
window.addEventListener("load", updateNavigation);




function openImg(img) {
    const modal = document.getElementById("imgModal");
    const modalImg = document.getElementById("modalImg");

    modal.style.display = "flex";
    modalImg.src = img.src;
}

function closeImg() {
    document.getElementById("imgModal").style.display = "none";
}
