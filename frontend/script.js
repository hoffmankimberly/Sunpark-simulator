// Prendo gli elementi dal DOM
const potenzaInput = document.getElementById('potenza');
const zonaSelect = document.getElementById('zona');
const rendimentoInput = document.getElementById('rendimento');
const calcolaBtn = document.getElementById('calcola');
const risultatoDiv = document.getElementById('risultato');
const stampaBtn = document.getElementById('stampa');

let myChart = null; // variabile per il grafico

calcolaBtn.addEventListener('click', async () => {
    const power_kwp = parseFloat(potenzaInput.value);
    const zone = zonaSelect.value;
    const efficiency = parseFloat(rendimentoInput.value);

    if (isNaN(power_kwp) || isNaN(efficiency)) {
        risultatoDiv.innerHTML = '<p style="color:red;">Inserisci valori validi.</p>';
        return;
    }

    const payload = { power_kwp, zone, efficiency };

    try {
        const response = await fetch('http://localhost:8000/simulate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            risultatoDiv.innerHTML = '<p style="color:red;">Errore nella simulazione.</p>';
            return;
        }

        const data = await response.json();

        // Mostra il risultato numerico
        risultatoDiv.innerHTML = `
            <p><strong>Produzione annuale:</strong> ${data.annual_kwh.toFixed(2)} kWh</p>
            <p><strong>Produzione mensile media:</strong> ${data.monthly_kwh.toFixed(2)} kWh</p>
        `;

        // --- GRAFICO MENSILE ---
        const monthlyValue = data.monthly_kwh;
        const mesi = ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"];
        const valoriMensili = Array(12).fill(monthlyValue);

        const ctx = document.getElementById('grafico').getContext('2d');

        // Se esiste già un grafico, lo distruggo
        if (myChart) {
            myChart.destroy();
        }

        // Creo il nuovo grafico
        myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: mesi,
                datasets: [{
                    label: 'Produzione mensile (kWh)',
                    data: valoriMensili,
                    backgroundColor: 'rgba(255, 159, 64, 0.6)',
                    borderColor: 'rgba(255, 159, 64, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });

    } catch (err) {
        risultatoDiv.innerHTML = '<p style="color:red;">Errore di connessione al server.</p>';
    }
});

// Pulsante stampa PDF
stampaBtn.addEventListener('click', () => {
    window.print();
});
