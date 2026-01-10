/*

Basit Kullanıcı Yönetim Sistemi (Arama, Ekleme, Silme, Güncelleme) (Yeni yıl hediyesi 🥳)

Kullanıcıya hangi işlemi yapmak istediği sorulacak ve seçilen işlem, ilgili fonksiyon çalıştırılarak gerçekleştirilecektir.

Program, kullanıcı çalışmaya devam edecektir.

NOT : Bu ödev ile uğraşmanızı ve yapabildiğiniz kadar yapmanızı istiyorum. Bir sonraki derste birlikte bakacağız. Benim yaptığım ile sizin yaptığınızı karşılaştırmanız için uğraşmanız çok önemli. 🙏🏼

let isimler = ['Nihat', 'Orhan', 'Furkan'];
let soyisimler = ['Duysak', 'Ekici', 'Özay'];
let yaslar = [29, 29, 29];

1) Kullanıcı Arama

    Girilen isme göre kullanıcıyı bulur
    Büyük/küçük harf duyarlılığı olmadan arama yapar
    Bulunursa kullanıcı bilgilerini gösterir

2) Yeni Kullanıcı Ekleme

    İsim, soyisim ve yaş bilgileri alınır
    Bilgiler ilgili dizilere eklenir
    Eklenen kullanıcı konsola yazdırılır

3) Kullanıcı Silme

    Girilen isme göre kullanıcı aranır
    Bulunursa tüm bilgileri dizilerden silinir
    Silinen kullanıcı bilgisi gösterilir

4) Kullanıcı Güncelleme

    Var olan bir kullanıcının bilgileri değiştirilir
    Güncellenen bilgiler dizilerde güncellenir
    Son hali konsola yazdırılır

5) Kullanıcıları Listeleme

    Sistemdeki tüm kullanıcılar listelenir

*/

let userFirstName = ['Nihat', 'Orhan', 'Furkan'];
let userLastName = ['Duysak', 'Ekici', 'Özay'];
let userAge = [29, 29, 29];

let process = Number(prompt("Tercihler ve Numaraları \n\n 1-Kullanıcı Arama \n 2-Kullanıcı Ekleme \n 3-Kullanıcı Silme \n 4-Kullanıcı Güncelleme \n 5-Yeni Yıl Hediyesi \n 6-Çıkış Yap \n\n Yapmak İstediğiniz İşlemin Numarasını Giriniz"));

while (process) {
  if (process === 1) {
    let searchName = prompt("Aranacak İsmi Giriniz");
    function userSearch(process) {
      userFirstName.indexOf(process);
      let foundName = userFirstName.indexOf(userFirstName);
      console.log(foundName);
    }
    userSearch(searchName);
  } else if (process === 2) {
    let addName = prompt("Eklenecek İsmi Giriniz");
    function addSearch() {
      
    }
    addSearch(searchName);
  } else if (process === 3) {
    let deleteName = prompt("Silinecek İsmi Giriniz");
    function deleteSearch() {
      
    }
    deleteSearch();
  } else if (process === 4) {
    let updateName = prompt("Güncellenecek İsmi Giriniz");
    function addSearch() {
      
    }
    updateSearch();
  }else if (process === 5) {
    let giftName = prompt("Hediye İçin İsmi Giriniz");
    function giftSearch() {
      
    }
    giftSearch();
  }
}