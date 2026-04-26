import './style.css'
document.getElementById('formInscription').addEventListener('submit', function(event) {
    // Récupération des valeurs
    const Nom = document.getElementById('Nom').value;
    const email = document.getElementById('email').value;
    const Passeword = document.getElementById('passeword').value;
    let valid = true;

    // Validation simple
    if (Nom.trim() === '' || email.trim() === '' || password.length < 6) {
        alert('Veuillez remplir tous les champs (mot de passe > 6 caractères).');
        valid = false;
    }

    // Empêcher l'envoi du formulaire si invalide
    if (!valid) {
        event.preventDefault();
    } else {
        alert('Inscription réussie !');
    }
});
