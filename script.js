const form = document.getElementById('result-form');
const submitBtn = document.getElementById('submit-btn');
const resultBox = document.getElementById('result-box');
const resultIcon = document.getElementById('result-icon');
const resultTitle = document.getElementById('result-title');
const resultMessage = document.getElementById('result-message');

// The user will provide the deployment ID later, or you can replace it here
let DEPLOYMENT_ID = 'AKfycbwhQoSp-dTZ5ExHVSmFXFaziFGkJzb8uM2PTipREvIyPv8dc_EDlIdajkZFO7RW1XJ6'; 
let APP_SCRIPT_URL = `https://script.google.com/macros/s/${DEPLOYMENT_ID}/exec`;

// The `rollNumbers` variable is now loaded globally via data.js
// No need to fetch it over HTTP, which prevents CORS issues when opening locally.

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Reset UI
    resultBox.classList.add('hidden');
    resultBox.className = 'result-box hidden';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Checking...';

    const name = document.getElementById('name').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const rollNumber = document.getElementById('roll-number').value.trim();

    // Check Qualification
    // Use binary search or standard includes depending on size. 
    // It's 9000 elements, so .includes() is perfectly fast enough.
    const isQualified = rollNumbers.includes(rollNumber);

    const status = isQualified ? "Qualified" : "Not Qualified";

    // Show result to user
    if (isQualified) {
        resultBox.classList.add('success');
        resultIcon.textContent = '🎉';
        resultTitle.textContent = 'Congratulations!';
        resultMessage.textContent = `Hello ${name}, you have qualified for the next stage.`;
    } else {
        resultBox.classList.add('error');
        resultIcon.textContent = '😔';
        resultTitle.textContent = 'Not Qualified';
        resultMessage.textContent = `Hello ${name}, unfortunately, your roll number is not in the qualified list.`;
    }
    resultBox.classList.remove('hidden');

    // Send data to Google Sheet
    if (DEPLOYMENT_ID !== 'YOUR_DEPLOYMENT_ID_HERE') {
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('mobile', mobile);
            formData.append('rollNumber', rollNumber);
            formData.append('status', status);

            await fetch(APP_SCRIPT_URL, {
                method: 'POST',
                body: formData,
                mode: 'no-cors' // Prevent CORS errors when submitting to Google Apps Script
            });
            console.log("Data successfully sent to Google Sheet.");
        } catch (error) {
            console.error("Error saving data:", error);
        }
    } else {
        console.warn("Deployment ID not set. Data not sent to Google Sheets.");
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Check Result';
});
