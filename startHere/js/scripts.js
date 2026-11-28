const getString = window.location.search;

console.log(getString);

const myIfo = new URLSearchParams(getString);
console.log(myIfo);

console.log(myIfo.get('first'));
console.log(myIfo.get('last'));
console.log(myIfo.get('ordinances'));
console.log(myIfo.get('date'));
console.log(myIfo.get('location'));
console.log(myIfo.get('phone'));
console.log(myIfo.get('email'));

document.querySelector('#results').innerHTML = `
<p>Appointment for ${myIfo.get('first')}  ${myIfo.get('last')}</p>
<p>Proxy  ${myIfo.get('ordinances')}  ${myIfo.get('date')}  ${myIfo.get('location')}</p>
<p>Phone: ${myIfo.get('phone')}</p>
<p>Email: ${myIfo.get('email')}</p>
`