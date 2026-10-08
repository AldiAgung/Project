const tombolFilter = document.querySelectorAll(".filter-btn");
const itemGaleri = document.querySelectorAll(".item-galeri");
var kotakgambarPenuh = document.getElementById("gambarBesar");
var gambarPenuh = document.getElementById("gambar-Besar");

function bukaGambar(pic) {
    kotakgambarPenuh.style.display = "flex";
    gambarPenuh.src = pic;
}

function tutupGambar() {
    kotakgambarPenuh.style.display = "none";
}

tombolFilter.forEach((button) => {
    button.addEventListener("click", () => {
        tombolFilter.forEach((tombol) =>{
            tombol.classList.remove("active");
        });

        button.classList.add("active");

        const nilaiValue = button.dataset.filter;
        itemGaleri.forEach(item => {
            if (nilaiValue === "semua" || item.classList.contains(nilaiValue)){
                item.classList.remove("hidden");
            } else{
                item.classList.add("hidden")
            }
        });
    });
});