document.getElementById('startSimulation').addEventListener('click', startSimulation);
document.getElementById('stopSimulation').addEventListener('click', stopSimulation);
document.getElementById('getState').addEventListener('click', getState);
document.getElementById('selectTransition1').addEventListener('click', () => selectTransition(1));
document.getElementById('selectTransition2').addEventListener('click', () => selectTransition(2));

document.getElementById('cifFile').addEventListener('change', function() {
    const file = this.files[0];
    const formData = new FormData();
    formData.append('file', file);

    fetch('/upload-cif-file', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        updateConsole(data);
        fetchCifContent();
    })
    .catch(error => console.error('Error  file:', error));
});


function fetchCifContent() {
    fetch('/get-cif-content')
        .then(response => response.text())
        .then(data => {
            console.log("CIF File spec:", data);
            updateConsole("CIF File spec:\n" + data);
        })
        .catch(error => console.error('Error fetching CIF', error));
}


function updateConsole(output) {
    document.getElementById('consoleOutput').innerText = output;
}

function startSimulation() {

    fetch('/run-simulation')  
        .then(response => response.text())  
        .then(data => {
            
            console.log("Simulation started", data);

            return fetch('/get-cif-content');  
        })
        .then(response => response.text())  
        .then(cifContent => {

            const parsedData = parseCIF(cifContent);

            
            drawAutomaton(parsedData, "#graph");

           
            updateConsole("Simulation started ");
        })
        .catch(error => {
            
            console.error('Error starting ', error);
            updateConsole("Error: " + error.message);
        });
}

function updateConsole(output) {
    document.getElementById('consoleOutput').innerText = output;
}

function stopSimulation() {
    fetch('/stop-simulation')
        .then(response => response.text())
        .then(data => updateConsole(data))
        .catch(error => console.error('Error stopping ', error));
}


function getState() {
    fetch('/get-state')
        .then(response => response.text())
        .then(data => updateConsole(data))
        .catch(error => console.error('Error ', error));
}


function selectTransition(transitionId) {
    fetch(`/select-transition/${transitionId}`)
        .then(response => response.text())
        .then(data => updateConsole(data))
        .catch(error => console.error('Error', error));
}
