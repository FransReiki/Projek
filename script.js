const tombolStart = document.getElementById('tombol');
const teks = document.getElementById('teks')

tombolStart.addEventListener('click', function() {
    setInterval(function () {
        teks.innerHTML += 'romauli ';
        teks.innerHTML += 'gracia ';
        teks.innerHTML += 'FRIT ';
    })
});