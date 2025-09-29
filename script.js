const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalSize = document.getElementById("modal-size");
const modalDesc = document.getElementById("modal-desc");

function showModal(title, img, price, size, desc) {
    modal.classList.add("open");
    modalImg.src = img;
    modalTitle.textContent = title;
    modalPrice.textContent = price;
    modalSize.textContent = size;
    modalDesc.textContent = desc;
}

function closeModal() {
    modal.classList.remove("open");
}


window.onclick = function (e) {
    if (e.target === modal) {
        closeModal();
    }
}