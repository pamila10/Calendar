const cardsContainer = document.querySelector('.cards');
const loadMoreBtn = document.getElementById('loadMore');

// Initialize Flatpickr for both inputs
const fromPicker = flatpickr("#dateFrom", {
  dateFormat: "Y-m-d",
  locale: {
    weekdays: {
      shorthand: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      longhand: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    }
  },
  onOpen: function(selectedDates, dateStr, instance) {
    const container = document.querySelector("#dateFrom").parentElement;
    container.querySelector(".close-btn").style.display = "inline";
  },
  onClose: function(selectedDates, dateStr, instance) {
    const container = document.querySelector("#dateFrom").parentElement;
    container.querySelector(".close-btn").style.display = "none";
  },
  onChange: updateFilter
});

const toPicker = flatpickr("#dateTo", {
  dateFormat: "Y-m-d",
  locale: {
    weekdays: {
      shorthand: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
      longhand: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    }
  },
  onOpen: function(selectedDates, dateStr, instance) {
    const container = document.querySelector("#dateFrom").parentElement;
    container.querySelector(".close-btn").style.display = "inline";
  },
  onClose: function(selectedDates, dateStr, instance) {
    const container = document.querySelector("#dateFrom").parentElement;
    container.querySelector(".close-btn").style.display = "none";
  },
  onChange: updateFilter
});

document.querySelectorAll(".close-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = btn.parentElement.querySelector("input");
    input.value = "";
  });
});

let cardsData = [];
let currentIndex = 0;
let viewMode = "list";

// Function to filter cards based on range
function updateFilter() {
  const fromDate = fromPicker.selectedDates[0];
  const toDate = toPicker.selectedDates[0];

  if (!fromDate || !toDate) return;

  document.querySelectorAll('.card').forEach(card => {
    const cardDate = new Date(card.getAttribute('data-date'));
    console.log(fromDate)
    console.log(toDate)
    console.log(cardDate)
    if (cardDate >= fromDate && cardDate <= toDate) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

const listBtn = document.getElementById('listView');
const gridBtn = document.getElementById('gridView');

//Cards view
document.getElementById('listView').addEventListener('click', () => {
  viewMode = "list";
  cardsContainer.classList.remove('grid');
  cardsContainer.classList.add('list');
  cardsContainer.innerHTML = "";
  currentIndex = 0;
  renderCards();
  listBtn.classList.add('active');
  gridBtn.classList.remove('active');
});

document.getElementById('gridView').addEventListener('click', () => {
  viewMode = "grid";
  cardsContainer.classList.remove('list');
  cardsContainer.classList.add('grid');
  cardsContainer.innerHTML = "";
  currentIndex = 0;
  renderCards();
  gridBtn.classList.add('active');
  listBtn.classList.remove('active');
});

// Default view
cardsContainer.classList.add('list');

fetch('cards.json')
  .then(response => response.json())
  .then(data => {
    cardsData = data;
    renderCards();
  });

// Render cards
function renderCards() {
  const count = viewMode === "list" ? 9 : 8;
  const slice = cardsData.slice(currentIndex, currentIndex + count);

  let lastCardElement = null;

  slice.forEach(card => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
    
    cardElement.dataset.date = formattedDate;

    cardElement.innerHTML = `
      <img src="${card.image}" alt="Card image">
      <div class="card__text">
        <div class="row">
          <span class="label">Today</span>
          <span class="card__todayLabel date label">${formattedDate}</span>
          <div class="card__todayIcons">
            <span class="card__likes">
              <svg class="icon-heart" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
              </svg>
              ${card.todayLikes}
            </span>
            <span class="card__comments">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
              </svg>
              ${card.todayComments}
            </span>
          </div>
        </div>
        <div class="row">
          <span class="card__dateLabel date label">${formattedDate}</span>
          <div class="card__daysIcons">
            <span class="card__likes">
              <svg class="icon-heart" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
              </svg>
              ${card.todayLikes}
            </span>
            <span class="card__comments">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
              </svg>
              ${card.todayComments}
            </span>
          </div>
          <div>
            <span class="card__likes">
              <svg class="icon-heart" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
              </svg>
              ${card.dateLikes}
            </span>
            <span class="card__comments">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
              </svg>
              ${card.dateComments}
            </span>
          </div>
        </div>
        <div class="row">
          <span class="label">${card.uploadText}</span>
          <span class="date">${card.uploadDate}</span>
        </div>
      </div>
    `;
    cardsContainer.appendChild(cardElement);

    setTimeout(() => {
      cardElement.classList.add('visible');
    }, 50);

    lastCardElement = cardElement;

  });
  currentIndex += count;

  return lastCardElement;
}

loadMoreBtn.addEventListener("click", () => {
  const lastCard = renderCards(viewMode === "list" ? 9 : 8);
  if (lastCard) {
    lastCard.scrollIntoView({ behavior: "smooth", block: "end" });
  }
});



