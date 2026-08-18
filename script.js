const DAY_IN_MS = 1000 * 60 * 60 * 24;
const HOUR_IN_MS = 1000 * 60 * 60;
const MINUTE_IN_MS = 1000 * 60;

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("age-form");
  const birthdateInput = document.getElementById("birthdate");

  if (birthdateInput) {
    birthdateInput.setAttribute("max", new Date().toISOString().split("T")[0]);
  }

  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const birthdateValue = birthdateInput.value;

    if (!birthdateValue) {
      showError("Please select a birth date");
      return;
    }

    const birthdate = new Date(`${birthdateValue}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(birthdate.getTime())) {
      showError("Please select a valid birth date");
      return;
    }

    if (birthdate > today) {
      showError("Birth date cannot be in the future");
      return;
    }

    const age = calculateAge(birthdate, today);
    const totalDaysLived = Math.floor((today - birthdate) / DAY_IN_MS);
    const timeProgress = getTimeLivedToday(birthdate, today);

    displayResult(
      age.years,
      age.months,
      age.days,
      totalDaysLived,
      timeProgress.hours,
      timeProgress.minutes,
      birthdate,
    );
  });
});

function calculateAge(birthdate, today) {
  let years = today.getFullYear() - birthdate.getFullYear();
  let months = today.getMonth() - birthdate.getMonth();
  let days = today.getDate() - birthdate.getDate();

  if (days < 0) {
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0) {
    years = 0;
  }

  return { years, months, days };
}

function getTimeLivedToday(birthdate, today) {
  const birthTimeToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    birthdate.getHours(),
    birthdate.getMinutes(),
    birthdate.getSeconds(),
  );

  let elapsedMs = today - birthTimeToday;

  if (elapsedMs < 0) {
    elapsedMs = 0;
  }

  const hours = Math.floor(elapsedMs / HOUR_IN_MS);
  const minutes = Math.floor((elapsedMs % HOUR_IN_MS) / MINUTE_IN_MS);

  return { hours, minutes };
}

function displayResult(
  years,
  months,
  days,
  totalDays,
  hours,
  minutes,
  birthdate,
) {
  const resultDiv = document.getElementById("result");

  const dayOfWeek = birthdate.toLocaleDateString("en-US", { weekday: "long" });
  const formattedBirthdate = birthdate.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  resultDiv.innerHTML = `
        <div class="result-box animated" aria-live="polite">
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
                <p><strong>Today’s Progress:</strong> ${hours}h ${minutes}m into this day</p>
                <p><strong>Next Birthday:</strong> In ${calculateDaysUntilBirthday(birthdate)} days 🎉</p>
            </div>
        </div>
    `;
}

function calculateDaysUntilBirthday(birthdate) {
  const today = new Date();
  let nextBirthday = new Date(
    today.getFullYear(),
    birthdate.getMonth(),
    birthdate.getDate(),
  );

  if (nextBirthday <= today) {
    nextBirthday = new Date(
      today.getFullYear() + 1,
      birthdate.getMonth(),
      birthdate.getDate(),
    );
  }

  const daysLeft = Math.ceil((nextBirthday - today) / DAY_IN_MS);
  return daysLeft;
}

function showError(message) {
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = `<div class="error-box">${message}</div>`;
}
