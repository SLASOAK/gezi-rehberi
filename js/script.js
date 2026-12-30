// Telefonda menüyü açar ve kapatır
function menuAc() {
    document.getElementById("menu").classList.toggle("acildi");
}

// Sayfa aşağı kayınca menünün altına gölge ekler
window.addEventListener("scroll", function () {
    var ust = document.querySelector("header");
    ust.classList.toggle("golge", window.scrollY > 10);
});

// Gezi önerisini açar ve kapatır
function oneriAc(buton) {
    var cevap = buton.nextElementSibling;
    var isaret = buton.querySelector("span");

    cevap.classList.toggle("acildi");

    if (cevap.classList.contains("acildi")) {
        isaret.textContent = "−";
    } else {
        isaret.textContent = "+";
    }
}

// Galeride sadece seçilen şehrin fotoğraflarını gösterir
function filtrele(sehir, buton) {
    var fotolar = document.querySelectorAll(".galeri button");

    for (var i = 0; i < fotolar.length; i++) {
        if (sehir == "hepsi" || fotolar[i].dataset.sehir == sehir) {
            fotolar[i].style.display = "block";
        } else {
            fotolar[i].style.display = "none";
        }
    }

    butonSec(buton);
}

// Galerideki fotoğrafı büyük gösterir
function fotoAc(buton) {
    var foto = buton.querySelector("img");

    document.getElementById("buyukResim").src = foto.src;
    document.getElementById("buyukResim").alt = foto.alt;
    document.getElementById("fotoAdi").textContent = foto.alt;
    document.getElementById("buyukFoto").classList.add("acildi");
    document.getElementById("kapatButon").focus();
}

// Büyük fotoğrafı kapatır
function fotoKapat() {
    document.getElementById("buyukFoto").classList.remove("acildi");
}

// Esc tuşuna basınca büyük fotoğrafı kapatır
document.addEventListener("keydown", function (olay) {
    if (olay.key == "Escape" && document.getElementById("buyukFoto")) {
        fotoKapat();
    }
});

// İletişim formunu kontrol eder
function formKontrol() {
    var ad = document.getElementById("ad").value.trim();
    var eposta = document.getElementById("eposta").value.trim();
    var mesaj = document.getElementById("mesaj").value.trim();
    var sonuc = document.getElementById("sonuc");

    sonuc.className = "hata";

    if (ad == "" || eposta == "" || mesaj == "") {
        sonuc.textContent = "Lütfen bütün alanları doldurun.";
    } else if (!eposta.includes("@") || !eposta.includes(".")) {
        sonuc.textContent = "Lütfen geçerli bir e-posta adresi yazın.";
    } else {
        sonuc.className = "basarili";
        sonuc.textContent = "Teşekkürler " + ad + ", formu doğru doldurdunuz!";
    }

    // Sayfanın yenilenmesini engeller
    return false;
}

// ---------- Koyu tema ----------

// Temayı uygular, ay ve güneş simgesi CSS ile değişir
function temaUygula(tema) {
    if (tema == "koyu") {
        document.body.classList.add("koyuTema");
    } else {
        document.body.classList.remove("koyuTema");
    }
}

// Butona basınca temayı değiştirir ve seçimi kaydeder
function temaDegistir() {
    var tema = "koyu";

    if (document.body.classList.contains("koyuTema")) {
        tema = "acik";
    }

    temaUygula(tema);
    localStorage.setItem("tema", tema);
}

// Sayfa açılınca kayıtlı temayı kullanır
temaUygula(localStorage.getItem("tema"));

// Basılan butonu seçili yapar, yanındakilerin seçimini kaldırır
function butonSec(buton) {
    buton.parentElement.querySelector(".secili").classList.remove("secili");
    buton.classList.add("secili");
}

// ---------- Gezi planlayıcı ----------

// Şehirlerin bilgileri. Puanlar 1 (az uygun) ile 3 (çok uygun) arasındadır.
var sehirler = [
    {
        ad: "İstanbul",
        link: "istanbul.html",
        puan: { tarih: 3, doga: 1, deniz: 1, yemek: 3, foto: 3, macera: 1, ilkbahar: 3, yaz: 2, sonbahar: 3, kis: 2 },
        gunler: [
            { tur: "tarih", yer: "Ayasofya ve Sultanahmet Camii" },
            { tur: "yemek", yer: "Kapalıçarşı ve Mısır Çarşısı" },
            { tur: "foto", yer: "Galata Kulesi ve İstiklal Caddesi" },
            { tur: "deniz", yer: "Vapurla Boğaz turu" },
            { tur: "doga", yer: "Büyükada'da yürüyüş" }
        ],
        kalma: {
            pansiyon: "Kadıköy çevresinde pansiyon ya da hostel arayabilirsin.",
            otel: "Sultanahmet çevresindeki oteller tarihi yerlere yakındır.",
            ozel: "Boğaz manzaralı bir otel seçebilirsin."
        }
    },
    {
        ad: "Nevşehir",
        link: "kapadokya.html",
        puan: { tarih: 2, doga: 3, deniz: 0, yemek: 2, foto: 3, macera: 3, ilkbahar: 3, yaz: 2, sonbahar: 3, kis: 2 },
        gunler: [
            { tur: "tarih", yer: "Göreme Açık Hava Müzesi" },
            { tur: "foto", yer: "Uçhisar Kalesi ve gün batımı" },
            { tur: "macera", yer: "Derinkuyu Yeraltı Şehri" },
            { tur: "doga", yer: "Güvercinlik Vadisi'nde yürüyüş" },
            { tur: "yemek", yer: "Avanos'ta çömlek atölyesi ve testi kebabı" }
        ],
        kalma: {
            pansiyon: "Göreme'deki pansiyonlara bakabilirsin.",
            otel: "Ürgüp ve Göreme'de otel seçeneği çoktur.",
            ozel: "Kayaya oyulmuş bir mağara otelde kalabilirsin."
        }
    },
    {
        ad: "Antalya",
        link: "antalya.html",
        puan: { tarih: 2, doga: 2, deniz: 3, yemek: 2, foto: 2, macera: 2, ilkbahar: 3, yaz: 3, sonbahar: 3, kis: 1 },
        gunler: [
            { tur: "tarih", yer: "Kaleiçi ve Hadrian Kapısı" },
            { tur: "deniz", yer: "Konyaaltı Plajı" },
            { tur: "doga", yer: "Düden Şelalesi" },
            { tur: "foto", yer: "Aspendos Antik Tiyatrosu" },
            { tur: "macera", yer: "Köprülü Kanyon'da rafting" }
        ],
        kalma: {
            pansiyon: "Kaleiçi'ndeki küçük pansiyonlara bakabilirsin.",
            otel: "Konyaaltı'ndaki oteller plaja yakındır.",
            ozel: "Kaleiçi'nde eski bir evden dönüştürülmüş butik otelde kalabilirsin."
        }
    }
];

var kimleYazilari = {
    tek: "Tek başına gidiyorsan planını bir yakınınla paylaş.",
    aile: "Aileyle giderken güne az yer koyun, dinlenmeye zaman kalsın.",
    arkadas: "Arkadaşlarla giderken ortak harcamaları önceden konuşun."
};

var ilgiAdlari = { tarih: "tarih", doga: "doğa", deniz: "deniz", yemek: "yemek", foto: "fotoğraf", macera: "macera" };

// Kullanıcının seçimleri
var secim = { ilgi: ["tarih"], mevsim: "ilkbahar", kimle: "arkadas", kalma: "otel" };
var secilenSehir = "";

// Tek seçim yapılan butonlar
function tekSec(grup, deger, buton) {
    secim[grup] = deger;
    butonSec(buton);
    secilenSehir = "";
    planGoster();
}

// Birden fazla seçim yapılan butonlar
function cokluSec(grup, deger, buton) {
    var sira = secim[grup].indexOf(deger);

    if (sira == -1) {
        secim[grup].push(deger);
    } else if (secim[grup].length > 1) {
        secim[grup].splice(sira, 1);
    } else {
        return; // En az bir seçim kalmalı
    }

    buton.classList.toggle("secili");
    secilenSehir = "";
    planGoster();
}

// Şehrin seçimlere yüzde kaç uyduğunu hesaplar
function uygunluk(sehir) {
    var toplam = sehir.puan[secim.mevsim];

    for (var i = 0; i < secim.ilgi.length; i++) {
        toplam += sehir.puan[secim.ilgi[i]];
    }

    var enFazla = (secim.ilgi.length + 1) * 3;
    return Math.round(toplam / enFazla * 100);
}

// Sıradaki başka bir şehrin planını açar
function sehirSec(ad) {
    secilenSehir = ad;
    planGoster();
}

// Bütün planı seçimlere göre yeniden yazar
function planGoster() {
    var gun = Number(document.getElementById("gun").value);
    document.getElementById("gunYazi").textContent = gun + " gün";

    // Şehirleri en uygundan en az uyguna sıralar
    var sirali = sehirler.slice().sort(function (a, b) {
        return uygunluk(b) - uygunluk(a);
    });

    if (secilenSehir == "") {
        secilenSehir = sirali[0].ad;
    }

    var kartlar = "";
    var sehir;

    for (var i = 0; i < sirali.length; i++) {
        var s = sirali[i];
        var sinif = "sonucKart";

        if (s.ad == secilenSehir) {
            sinif += " secili";
            sehir = s;
        }

        kartlar += '<button type="button" class="' + sinif + '" onclick="sehirSec(\'' + s.ad + '\')">' +
            "<b>" + s.ad + "</b><span>%" + uygunluk(s) + " uygun</span></button>";
    }

    document.getElementById("sehirSirasi").innerHTML = kartlar;

    // Seçilen ilgilere uyan günleri öne alır
    var gunler = sehir.gunler.slice().sort(function (a, b) {
        return secim.ilgi.includes(b.tur) - secim.ilgi.includes(a.tur);
    });

    var liste = "";
    for (var j = 0; j < gun; j++) {
        liste += "<li><b>" + (j + 1) + ". gün</b> " + gunler[j].yer + "</li>";
    }

    var uyanlar = secim.ilgi.filter(function (ilgi) {
        return sehir.puan[ilgi] >= 2;
    }).map(function (ilgi) {
        return ilgiAdlari[ilgi];
    });

    var neden = "Seçtiğin ilgilere çok uygun değil, istersen başka bir şehre bak.";
    if (uyanlar.length > 0) {
        neden = "Seçimlerinden şunlara uyuyor: " + uyanlar.join(", ") + ".";
    }

    document.getElementById("planBaslik").textContent = sehir.ad + " için " + gun + " günlük plan";
    document.getElementById("planNeden").textContent = neden;
    document.getElementById("planListe").innerHTML = liste;
    document.getElementById("kalmaOneri").textContent = sehir.kalma[secim.kalma];
    document.getElementById("kimleOneri").textContent = kimleYazilari[secim.kimle];
    document.getElementById("planLink").href = sehir.link;

    butceGoster(gun);
}

// Bütçeyi örnek yüzdelere göre böler
function butceGoster(gun) {
    var butce = Number(document.getElementById("butce").value);
    var kisi = Number(document.getElementById("kisi").value);
    var ozet = document.getElementById("butceOzet");
    var kutu = document.getElementById("butceListe");

    if (butce <= 0 || kisi < 1) {
        ozet.textContent = "Bütçeyi ve kişi sayısını yazarsan burada hesaplarız.";
        kutu.innerHTML = "";
        return;
    }

    var bolumler = [
        { ad: "Konaklama", yuzde: 40 },
        { ad: "Yemek", yuzde: 25 },
        { ad: "Ulaşım", yuzde: 20 },
        { ad: "Gezi ve müze", yuzde: 15 }
    ];

    // Bir günlük gezide konaklama gerekmez
    if (gun == 1) {
        bolumler = [
            { ad: "Yemek", yuzde: 40 },
            { ad: "Ulaşım", yuzde: 35 },
            { ad: "Gezi ve müze", yuzde: 25 }
        ];
    }

    var gunluk = Math.round(butce / kisi / gun);
    ozet.textContent = "Kişi başı günde yaklaşık " + gunluk.toLocaleString("tr-TR") + " TL düşüyor.";

    var satirlar = "";
    for (var i = 0; i < bolumler.length; i++) {
        var tutar = Math.round(butce * bolumler[i].yuzde / 100);

        satirlar += '<div class="butceSatir"><span>' + bolumler[i].ad + "</span><b>" + tutar.toLocaleString("tr-TR") +
            ' TL</b><div class="cubuk"><div style="width: ' + bolumler[i].yuzde + '%"></div></div></div>';
    }

    kutu.innerHTML = satirlar;
}

// Planla sayfası açılınca ilk planı gösterir
if (document.getElementById("gun")) {
    planGoster();
}

// ---------- Çanta listesi ----------

// Eşyayı seçer ya da bırakır, sonra seçilenleri sayar
function cantaSec(buton) {
    buton.classList.toggle("secili");

    var hepsi = document.querySelectorAll(".canta button").length;
    var secilen = document.querySelectorAll(".canta .secili").length;

    document.getElementById("cantaSayi").textContent = secilen + " / " + hepsi + " hazır";
}
