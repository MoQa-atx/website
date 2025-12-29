document.addEventListener('DOMContentLoaded', function() {
    
  
    const baslik = document.querySelector('.content-text h2');
    
    if (baslik && baslik.innerText === "Hoş Geldiniz") {
        const saat = new Date().getHours();
        let mesaj = "";

        if (saat < 12) {
            mesaj = "Günaydın, Hoş Geldiniz ";
        } else if (saat < 18) {
            mesaj = "İyi Günler, Hoş Geldiniz ";
        } else {
            mesaj = "İyi Akşamlar, Hoş Geldiniz ";
        }
        baslik.innerText = mesaj;
    }

    const form = document.querySelector('.contact-form');
    
    if (form) {
        form.addEventListener('submit', function(olay) {
            olay.preventDefault(); 

        
            const isimInput = form.querySelector('input[type="text"]');
            const mesajInput = form.querySelector('textarea');
            const buton = form.querySelector('button');

          
            const eskiYazi = buton.innerText;
            buton.innerText = "Gönderiliyor...";
            buton.style.backgroundColor = "#27ae60"; 

     
            setTimeout(function() {
                alert("Teşekkürler " + isimInput.value + "! Mesajın başarıyla alındı.");
                
                
                form.reset();
                buton.innerText = eskiYazi;
                buton.style.backgroundColor = "#3498db"; 
            }, 1500);
        });
    }

   
    const mailKutusu = document.querySelector('.contact-info p');
    
    if (mailKutusu) {
        mailKutusu.style.cursor = "pointer"; 
        mailKutusu.title = "Kopyalamak için tıkla";

        mailKutusu.addEventListener('click', function() {
            const mailAdresi = "omerersuva1@outlook.com";
            
            
            navigator.clipboard.writeText(mailAdresi).then(function() {
                alert("Mail adresi kopyalandı: " + mailAdresi);
            });
        });
    }

});