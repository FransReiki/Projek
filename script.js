const tombolStart = document.getElementById('tombol');
const teks = document.getElementById('teks')

tombolStart.addEventListener('click', function() {
    setInterval(function () {
        teks.innerHTML += 'Love Glori ';
        teks.innerHTML += 'dan gracia ';

    })
});