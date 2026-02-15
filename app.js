const formTrajet = document.getElementById('formTrajet');
const listeTrajets = document.getElementById('listeTrajets');
let trajets = [];
function chargerTrajets() {
    const trajetsSauves = localStorage.getItem('trajets');
    if (trajetsSauves) {
        trajets = JSON.parse(trajetsSauves); 
    } else {
        trajets = [
            { depart: 'Tunis', destination: 'Sousse', date: '2025-07-15', places: 3, prix: 15 },
            { depart: 'Sfax', destination: 'Tunis', date: '2025-07-16', places: 2, prix: 20 }
        ];
        sauvegarderTrajets();
    }
    afficherTrajets();
}
function sauvegarderTrajets() {
    localStorage.setItem('trajets', JSON.stringify(trajets));
}

function afficherTrajets() {
    if (trajets.length === 0) {
        listeTrajets.innerHTML = '<p>Aucun trajet pour le moment.</p>';
        return;
    }

    let html = '';
    for (let t of trajets) {
        html += `
            <div class="trajet-card">
                <p><strong>${t.depart} → ${t.destination}</strong></p>
                <p>Date : ${t.date}</p>
                <p>Places : ${t.places} | Prix : ${t.prix} DT</p>
            </div>
        `;
    }
    listeTrajets.innerHTML = html;
}
formTrajet.addEventListener('submit', function(event) {
    event.preventDefault(); 
    const depart = document.getElementById('depart').value;
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('date').value;
    const places = parseInt(document.getElementById('places').value);
    const prix = parseInt(document.getElementById('prix').value);

    const nouveauTrajet = {
        depart: depart,
        destination: destination,
        date: date,
        places: places,
        prix: prix
    };
    trajets.push(nouveauTrajet);
    sauvegarderTrajets();   
    afficherTrajets();      

    formTrajet.reset();
    alert('Trajet ajouté avec succès !');
});
chargerTrajets();
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log('Service Worker enregistré'))
        .catch(err => console.log('Erreur SW :', err));
}