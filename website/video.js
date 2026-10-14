const tombolFilter = document.querySelectorAll(".filter-btn");
const itemGaleri = document.querySelectorAll(".item-video");

const uploadVid = iframe => {
    const idChannel = 'UCoISTicDN5jYbMdm93USs-g'
    const linkChannel = encodeURIComponent(`https://www.youtube.com/feeds/videos.xml?channel_id=${idChannel}`)
    const URL = `https://api.rss2json.com/v1/api.json?rss_url=${linkChannel}`

    fetch(URL)
    .then(response => response.json())
    .then(result => {
        const nomorVideo  = iframe.getAttribute('vnum')
        const link = result.items[nomorVideo].link
        const id = link.substring(link.indexOf('=') + 1)     
        iframe.setAttribute('src', `https://youtube.com/embed/${id}?controls=0&autoplay=1`)
    })
    .catch(error => console.log('error', error))
    const iframe = document.getElementsByClassName('Videoterbaru')
    for (let i=0, len= iframe.length; i< len; i++){
        uploadVid(iframe[i])
    }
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