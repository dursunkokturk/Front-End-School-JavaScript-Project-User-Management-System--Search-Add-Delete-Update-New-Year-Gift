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





let userFirstName = ['Orhan', 'Nihat'];
let userLastName = ['Ekici', 'Duysak'];
let userAge = [29, 29];

let continues = true;

while (continues) {
  let choise = prompt(`
    Hangi işlemi yapmak istiyorsunuz?

    1 - Kullanıcı ara
    2 - Yeni kullanıcı ekle
    3 - Kullanıcı sil
    4 - Kullanıcı güncelle
    5 - Kullanıcıları listele
    0 - Çıkış

  `);

  switch (choise) {
    case '1':
      search();
      break;

    case '2':
      userAdd();
      break;

    case '3':
      userDelete();
      break;

    case '4':
      userUpdate();
      break;

    case '5':
      usersList();
      break;

    case '0':
      console.log('Çıkış yapıldı');
      continues = false;
      break;

    default:
      console.log('Geçersiz seçim yaptınız.');
  }
}

function search() {
  let searchedName = prompt('Aramak istediğiniz ismi giriniz:');

  searchedName = searchedName.toLowerCase();

  for (let i = 0; i < userFirstName.length; i++) {
    if (userFirstName[i].toLowerCase() === searchedName) {
      alert(`Aradığınız kişi: ${userFirstName[i]} ${userLastName[i]}, Yaş: ${userAge[i]}`);
      console.log(`Aradığınız kişi: ${userFirstName[i]} ${userLastName[i]}, Yaş: ${userAge[i]}`);
      return;
    }
  }

  console.log(`${searchedName} bulunamadı`);
}

function userAdd() {
  let newFirstName = prompt('Eklemek istediğiniz yeni isimi giriniz');
  let newLastName = prompt('Eklemek istediğiniz yeni soyisimi giriniz');
  let newAge = Number(prompt('Yeni kullanıcının yaşını giriniz'));

  userFirstName.push(newFirstName);
  userLastName.push(newLastName);
  userAge.push(newAge);

  alert(`Eklenen Kullanıcının Bilgileri. ${newFirstName} ${newLastName} - Yaş: ${newAge}`)
  console.log(`Eklenen Kullanıcının Bilgileri. ${newFirstName} ${newLastName} - Yaş: ${newAge}`)
}

function userDelete() {
  let deletedName = prompt('Silmek istediğiniz kişinin ismini giriniz.').toLowerCase();

  for (let i = 0; i < userFirstName.length; i++) {
    if (userFirstName[i].toLowerCase() === deletedName) {
      alert(`Silinen Kişinin Bilgileri: ${userFirstName[i]} ${userLastName[i]}, Yaş: ${userAge[i]}`);
      console.log(`Silinen Kişinin Bilgileri: ${userFirstName[i]} ${userLastName[i]}, Yaş: ${userAge[i]}`);

      userFirstName.splice(i, 1);
      userLastName.splice(i, 1);
      userAge.splice(i, 1);

      return;
    }
  }
  console.log(`${deletedName} bulunamadı.`);
}

function userUpdate() {
  let updatedName = prompt('Güncellemek istediğiniz kişinin ismini giriniz:').toLowerCase();

  for (let i = 0; i < userFirstName.length; i++) {
    if (userFirstName[i].toLowerCase() === updatedName) {
      let newFirstName = prompt('Yeni isimi giriniz:');
      let newLastName = prompt('Yeni soyisimi giriniz:');
      let newAge = prompt('Yeni yaşı giriniz:');

      userFirstName[i] = newFirstName;
      userLastName[i] = newLastName;
      userAge[i] = newAge;

      alert(`Güncellenen Kişinin Bilgileri: ${newFirstName} ${newLastName}, Yaş: ${newAge}`);
      console.log(`Güncellenen Kişinin Bilgileri: ${newFirstName} ${newLastName}, Yaş: ${newAge}`);
      return;
    }
  }
  console.log(`${updatedName} bulunamadı.`);
}

function usersList() {
  console.log('Tüm kullanıcılar:');

  for (let i = 0; i < userFirstName.length; i++) {
    console.log(`${userFirstName[i]} ${userLastName[i]}, Yaş: ${userAge[i]}`);
  }
}

// search();
// userAdd();
// userDelete();
// userUpdate();
// usersList();