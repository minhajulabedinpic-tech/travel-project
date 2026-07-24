let tripData = {
    destinations: [],
    activities: [],
    baseBudget: 0
};

// Date Validation
const startInput = document.getElementById('startDate');
const endInput = document.getElementById('endDate');

endInput.addEventListener('change', () => {
    if (startInput.value && endInput.value < startInput.value) {
        alert("End date cannot be before the start date!");
        endInput.value = "";
    }
});

// Add Destination
function addDestination() {
    const select = document.getElementById('destSelect');
    const selectedOption = select.options[select.selectedIndex];
    
    if (select.value === "") return;

    const dest = {
        name: selectedOption.value,
        price: parseFloat(selectedOption.getAttribute('data-price'))
    };

    tripData.destinations.push(dest);
    updateUI();
}

// Remove Destination
function removeDest(index) {
    tripData.destinations.splice(index, 1);
    updateUI();
}

// Activity Selection
document.querySelectorAll('.activity-check').forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
        const activity = {
            name: e.target.value,
            cost: parseFloat(e.target.getAttribute('data-cost'))
        };

        if (e.target.checked) {
            tripData.activities.push(activity);
        } else {
            tripData.activities = tripData.activities.filter(a => a.name !== activity.name);
        }
        updateUI();
    });
});

// Update the interface and calculate budget
function updateUI() {
    const destList = document.getElementById('selectedDestinations');
    const actList = document.getElementById('selectedActivities');
    const budgetDisplay = document.getElementById('totalBudget');
    const emptyMsg = document.getElementById('emptyMsg');

    // Toggle empty message
    emptyMsg.style.display = tripData.destinations.length === 0 ? 'block' : 'none';

    // Render Destinations
    destList.innerHTML = tripData.destinations.map((d, index) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
            ${d.name} ($${d.price})
            <span class="remove-btn" onclick="removeDest(${index})">&times;</span>
        </li>
    `).join('');

    // Render Activities
    actList.innerHTML = tripData.activities.map(a => `
        <li class="list-group-item">${a.name} ($${a.cost})</li>
    `).join('');

    // Calculate Total
    const destTotal = tripData.destinations.reduce((sum, d) => sum + d.price, 0);
    const actTotal = tripData.activities.reduce((sum, a) => sum + a.cost, 0);
    
    budgetDisplay.innerText = `$${destTotal + actTotal}`;
}