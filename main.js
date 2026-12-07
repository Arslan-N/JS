
function prosjek(a, b, c, d, e) {
  return (a + b + c + d + e) / 5;
}

function prolaz(bodovi) {
  return bodovi >= 50;
}

function odlican(bodovi) {
  return bodovi >= 80 && bodovi <= 100;
}

function izvjestaj(ime, a, b, c, d, e) {
  const rezultat = prosjek(a, b, c, d, e);
  console.log(`${ime}: Prosjek je ${rezultat}.`);
}

izvjestaj('Amra', 70, 75, 80, 75, 75);
console.log('Prolaz:', prolaz(50));
console.log('Odličan:', odlican(90));
