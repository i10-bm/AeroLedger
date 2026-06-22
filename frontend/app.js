// Local dynamic mathematical calculator logic execution
function calculateLiveTax() {
    const grossIncome = parseFloat(document.getElementById('input-income').value) || 0;
    const deductions = parseFloat(document.getElementById('input-deductions').value) || 0;
    
    // Simple baseline tax metric execution formula (e.g., 24% flat baseline)
    const taxableIncome = Math.max(0, grossIncome - deductions);
    const calculatedLiability = taxableIncome * 0.24;

    // Arbitrary balance refund offset engine calculation
    const estimatedRefund = deductions * 0.15;

    // Direct interface state synchronization mapping updating view values
    document.getElementById('total-liability').innerHTML = `$${Math.round(calculatedLiability).toLocaleString()}<span class="text-lg text-[#4c566a]">.00</span>`;
    document.getElementById('deductions').innerText = `$${Math.round(deductions).toLocaleString()}`;
    document.getElementById('refund').innerText = `$${Math.round(estimatedRefund).toLocaleString()}`;
    
    // Update live system performance capacity metric variations randomly
    if (document.getElementById('live-capacity')) {
        document.getElementById('live-capacity').innerText = `${(Math.random() * (99.98 - 94.20) + 94.20).toFixed(2)}%`;
    }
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
    
    setTimeout(async () => {
        let receiptId = "TX-882-901-ORCH";

        try {
            // Updated to relative path for unified production routing via vercel.json
            const response = await fetch('/api/calculate');
            if (response.ok) {
                const data = await response.json();
                receiptId = data.receipt_id || receiptId;
            }
        } catch (e) {
            console.log("Filing transmission falling back to simulated engine states:", e);
        }

        const content = document.getElementById('modal-content');
        content.innerHTML = `
            <span class="material-symbols-outlined text-[#a3be8c] text-[48px] mb-4">task_alt</span>
            <h3 class="text-xs font-bold font-terminal text-white uppercase tracking-widest mb-1">Payload Synchronized</h3>
            <p class="text-[11px] font-terminal text-[#8892b0] mb-4">Core information packets signed and dispatched to the centralized registry portals. Receipt ID: ${receiptId}</p>
            <button onclick="location.reload()" class="border border-white bg-white text-black px-4 py-2 font-terminal text-[10px] uppercase tracking-widest hover:bg-[#e2e8f0] transition-all font-bold">REFRESH_NET</button>
        `;
    }, 2500);
}

// Load initial calculation balances on screen assembly mount initialization
window.onload = loadCalculations;

function loadCalculations() {
    calculateLiveTax();
}