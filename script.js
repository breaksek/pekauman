function sendToWhatsApp(e) {
    e.preventDefault();
    
    const nomorWA = "6281331184338";
    const nama = document.getElementById('nama').value;
    const kontak = document.getElementById('kontak').value;
    const pesan = document.getElementById('pesan').value;
    const teksPesan = `Halo, saya *${nama}* (${kontak}).%0A%0A*Pesan:*%0A${pesan}`;
        
    window.open(`https://wa.me/${nomorTujuan}?text=${encodeURIComponent(teksPesan)}`, '_blank>
}
