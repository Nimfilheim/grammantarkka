/* Mobiilivalikon avaus ja sulkeminen.
   Painike saa aria-expanded-tilan ja valikko saa luokan "auki".
   Tyylit hoitavat näkymisen, tämä tiedosto vain vaihtaa tilaa. */

const nappi = document.querySelector('.valikko-nappi');
const valikko = document.querySelector('.paavalikko');

if (nappi && valikko) {
  nappi.addEventListener('click', function () {
    const auki = valikko.classList.toggle('auki');
    nappi.setAttribute('aria-expanded', auki ? 'true' : 'false');
  });
}
