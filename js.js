document.addEventListener('DOMContentLoaded', function () {
  const detailView    = document.getElementById('detail-view');
  const detailClose   = document.getElementById('detail-close');
  const detailContent = document.getElementById('detail-content');

  const data = {
    1: {
      title: "Mol go'shti sub",
      img: "rasm1.png",
      desc: "Shirali qovurilgan mol go'shti, yangi qizil piyoz halqalari, uzun mayin bulochkada tutunli barbekyu sousi",
      price: "24 000 ming"
    },
    2: {
      title: "Katta tovuq shawarma",
      img: "rasm2.png",
      desc: "Qizil qovurilgan tovuq go'shti, yangi bodring va pomidor, sharqona pomidor sousi.",
      price: "32 000 ming"
    },
    3: {
      title: "Achchiq lavash",
      img: "rasm3.png",
      desc: "Achchiq tovuq, cheddar pishloqi, pomidor, lavash, souslar bilan.",
      price: "35 000 ming"
    }
    // Yana boshqa itemlar qo'shing...
  };

  // Kartalarga listener o'rnatish
  document.querySelectorAll('.card-link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.dataset.id;
      openDetail(id);
    });
  });

  // Yopish tugmasi
  detailClose.addEventListener('click', function () {
    detailView.classList.add('hidden');
    detailContent.innerHTML = '';
  });

  // Detail ko'rsatish funksiyasi
  function openDetail(id) {
    const item = data[id];
    if (!item) {
      detailContent.innerHTML = `<p>Maʼlumot topilmadi</p>`;
      detailView.classList.remove('hidden');
      return;
    }

    detailContent.innerHTML = `
      <h2>${item.title}</h2>
      <img src="${item.img}" alt="${item.title}" style="max-width:100%; border-radius:4px; margin-bottom:1rem;">
      <p>${item.desc}</p>
      <p><strong>Narx:</strong> ${item.price}</p>
      <button id="close-detail-btn" class="btn2">Ortga</button>
    `;

    detailView.classList.remove('hidden');

    // Dinamik tugmaga listener
    document.getElementById('close-detail-btn').addEventListener('click', () => {
      detailView.classList.add('hidden');
      detailContent.innerHTML = '';
    });
  }
});


const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // sahifani yangilanishini to‘xtatadi
    alert('Xabaringiz muvaffaqiyatli yuborildi!');
    contactForm.reset(); // formani tozalash
  });
}
