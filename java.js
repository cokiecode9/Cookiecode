// --- Elemente aus dem HTML holen ---
const dialog = document.getElementById('meinPopup');
const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const saveUploadBtn = document.getElementById('saveUploadBtn');
const fileInput = document.getElementById('fileInput');
const bubblesContainer = document.getElementById('bubbles-container');

// Eine Liste (Array), um unsere Dateien zu speichern
let meineDateien = [];

// --- Pop-up steuern ---
openBtn.addEventListener('click', () => {
    dialog.showModal();
});

closeBtn.addEventListener('click', () => {
    dialog.close();
});

// --- Datei hochladen ---
saveUploadBtn.addEventListener('click', () => {
    // Schauen, ob eine Datei ausgewählt wurde
    const datei = fileInput.files[0];
    
    if (datei) {
        // Einen "Vorleser" erstellen, der den Text aus der Datei liest
        const reader = new FileReader();
        
        // Wenn der Vorleser fertig ist, machen wir Folgendes:
        reader.onload = function(ereignis) {
            const dateiInhalt = ereignis.target.result;
            
            // Neues Datei-Objekt erstellen
            const neueDatei = {
                name: datei.name,
                inhalt: dateiInhalt
            };
            
            // Zur Liste hinzufügen
            meineDateien.push(neueDatei);
            
            // Bubbles neu zeichnen
            bubblesAnzeigen();
            
            // Pop-up schließen und Input leeren
            dialog.close();
            fileInput.value = "";
        };
        
        // Lies die Datei als Text ein
        reader.readAsText(datei);
    } else {
        alert("Bitte wähle zuerst eine .txt Datei aus!");
    }
});

// --- Bubbles auf dem Bildschirm anzeigen ---
function bubblesAnzeigen() {
    // Zuerst den Container leer machen, damit nichts doppelt ist
    bubblesContainer.innerHTML = "";
    
    // Für jede Datei in unserer Liste eine Bubble bauen
    for (let i = 0; i < meineDateien.length; i++) {
        const datei = meineDateien[i];
        
        // Ein neues div (die Bubble) erstellen
        const bubbleDiv = document.createElement('div');
        bubbleDiv.className = "bubble";
        
        // Den Namen der Datei als Text
        const nameText = document.createElement('p');
        nameText.textContent = datei.name;
        
        // Einen Download-Button erstellen
        const downloadBtn = document.createElement('button');
        downloadBtn.textContent = "Download";
        downloadBtn.onclick = function() {
            herunterladen(datei.name, datei.inhalt);
        };
        
        // Einen Löschen-Button erstellen
        const loeschBtn = document.createElement('button');
        loeschBtn.textContent = "Löschen";
        loeschBtn.className = "delete-btn";
        loeschBtn.onclick = function() {
            // Löscht das Element aus der Liste und zeichnet neu
            meineDateien.splice(i, 1);
            bubblesAnzeigen();
        };
        
        // Alles in die Bubble packen
        bubbleDiv.appendChild(nameText);
        bubbleDiv.appendChild(downloadBtn);
        bubbleDiv.appendChild(loeschBtn);
        
        // Die Bubble in den Container auf der Webseite packen
        bubblesContainer.appendChild(bubbleDiv);
    }
}

// --- Datei herunterladen (Magischer Code für Anfänger) ---
function herunterladen(dateiname, text) {
    // Erstellt eine unsichtbare Datei im Browser
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', dateiname);

    // Klickt unsichtbar auf die Datei, damit der Download startet
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}