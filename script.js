const cardContainer = document.getElementById("cardContainer");
const addCardBtn = document.getElementById("addCardBtn");
const fetchCardsBtn = document.getElementById("fetchCardsBtn");

// دالة لإنشاء بطاقة جديدة
function createCard(title, content) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `<h4>${title}</h4><p>${content}</p>`;
  cardContainer.appendChild(card);
}

// (1) إضافة بطاقة يدوية عند الضغط على الزر
let counter = 1;
addCardBtn.addEventListener("click", () => {
  createCard("Card " + counter, "This is card number " + counter);
  counter++;
});

// (2) جلب بيانات من API باستخدام FetchAPI
fetchCardsBtn.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/posts?_limit=4")
    .then(res => res.json())
    .then(data => {
      // Higher Order Method → forEach
      data.forEach(post => {
        createCard(post.title, post.body);
      });
    })
    .catch(err => console.error("Error fetching data:", err));
});
