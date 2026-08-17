document.getElementById('age-form').addEventListener('submit', function(event){
    event.preventDefault();

    const birthdateInput = document.getElementById('birthdate').value;
    
    if(!birthdateInput) {
        showError('Please select a birth date');
        return;
    }
    
    const birthdate = new Date(birthdateInput);
    const today = new Date();

    // Validate future date
    if(birthdate > today) {
        showError('Birth date cannot be in the future');
        return;
    }

    // Calculate exact age
    let years = today.getFullYear() - birthdate.getFullYear();
    let months = today.getMonth() - birthdate.getMonth();
    let days = today.getDate() - birthdate.getDate();

    // Adjust for negative days
    if(days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    // Adjust for negative months
    if(months < 0) {
        years--;
        months += 12;
    }

    // Calculate total days lived
    const totalDaysLived = Math.floor((today - birthdate) / (1000 * 60 * 60 * 24));
    
    // Calculate hours, minutes, seconds lived today
    const birthTimeToday = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 
                                    birthdate.getHours(), birthdate.getMinutes(), birthdate.getSeconds());
    const timeLivedToday = today - birthTimeToday;
    const hoursLived = Math.floor(timeLivedToday / (1000 * 60 * 60));
    const minutesLived = Math.floor((timeLivedToday % (1000 * 60 * 60)) / (1000 * 60));

    displayResult(years, months, days, totalDaysLived, hoursLived, minutesLived, birthdate);
})

function displayResult(years, months, days, totalDays, hours, minutes, birthdate) {
    const resultDiv = document.getElementById('result');
    
    const dayOfWeek = birthdate.toLocaleDateString('en-US', { weekday: 'long' });
    const formattedBirthdate = birthdate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    
    resultDiv.innerHTML = `
        <div class="result-box animated">
            <div class="main-result">
                <div class="age-display">
                    <div class="age-item">
                        <span class="age-number">${years}</span>
                        <span class="age-label">Years</span>
                    </div>
                    <div class="age-item">
                        <span class="age-number">${months}</span>
                        <span class="age-label">Months</span>
                    </div>
                    <div class="age-item">
                        <span class="age-number">${days}</span>
                        <span class="age-label">Days</span>
                    </div>
                </div>
            </div>
            
            <div class="divider"></div>
            
            <div class="additional-info">
                <p><strong>Born:</strong> ${dayOfWeek}, ${formattedBirthdate}</p>
                <p><strong>Total Days Lived:</strong> ${totalDays.toLocaleString()} days</p>
                <p><strong>Today's Progress:</strong> ${hours}h ${minutes}m into this day</p>
                <p><strong>Next Birthday:</strong> In ${calculateDaysUntilBirthday(birthdate)} days 🎉</p>
            </div>
        </div>
    `;
}

function calculateDaysUntilBirthday(birthdate) {
    const today = new Date();
    let nextBirthday = new Date(today.getFullYear(), birthdate.getMonth(), birthdate.getDate());
    
    if(nextBirthday < today) {
        nextBirthday = new Date(today.getFullYear() + 1, birthdate.getMonth(), birthdate.getDate());
    }
    
    const daysLeft = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
    return daysLeft;
}

function showError(message) {
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `<div class="error-box">${message}</div>`;
}