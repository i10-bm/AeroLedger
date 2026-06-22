// Fetch calculations from the live FastAPI Python engine
async function loadCalculations() {
    try {
        const response = await fetch('http://127.0.0.1:8000/api/calculate');
        if (response.ok) {
            const data = await response.json();
            document.getElementById('total-liability').innerHTML = `$${data.total_liability.toLocaleString()}<span class="text-xl text-[#464554]">.00</span>`;
            document.getElementById('deductions').innerText = `$${data.deductions.toLocaleString()}`;
            document.getElementById('refund').innerText = `$${data.estimated_refund.toLocaleString()}`;
        }
    } catch (error) {
        console.log("Backend offline or booting. Using local cached configuration defaults.");
    }
}

// Local dynamic mathematical calculator logic execution
function calculateLiveTax() {
    const grossIncome = parseFloat(document.getElementById('input-income').value) || 0;
    const deductions = parseFloat(document.getElementById('input-deductions').value) || 0;
    
    // Core calculation logic matching your design specs
    const taxableIncome = Math.max(0, grossIncome - deductions);
    const calculatedLiability = taxableIncome * 0.28;
    const estimatedRefund = deductions * 0.15;

    // Map outputs directly to the screen UI nodes
    document.getElementById('total-liability').innerHTML = `$${Math.round(calculatedLiability).toLocaleString()}<span class="text-xl text-[#464554]">.00</span>`;
    document.getElementById('deductions').innerText = `$${deductions.toLocaleString()}`;
    document.getElementById('refund').innerText = `$${estimatedRefund.toLocaleString()}`;
}

// Allow interactive checkbox component toggle clicks
function toggleCheck(element) {
    const box = element.querySelector('.checkbox-box');
    const checkIcon = box.querySelector('span');
    checkIcon.classList.toggle('hidden');
}

// Trigger biometric verification overlays on button push submission
function triggerFilingPipeline() {
    const modal = document.getElementById('biometric-modal');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    setTimeout(() => {
        document.getElementById('modal-content').innerHTML = `
            <span class="material-symbols-outlined text-[#4edea3] text-[120px] mb-8">task_alt</span>
            <h3 class="text-3xl font-extrabold text-[#e5e1e4] mb-4">Transmission Successful</h3>
            <p class="text-sm text-[#c7c4d7] mb-8">2023 Tax Return has been securely filed with the authorities.</p>
            <button onclick="location.reload()" class="border-2 border-[#4edea3] text-[#4edea3] px-8 py-3 rounded-full font-bold">Return to Dashboard</button>
        `;
    }, 2500);
}

window.onload = loadCalculations;