const cardContainer = document.getElementById("cardContainer");
const fetchCardsBtn = document.getElementById("fetchCardsBtn");
const cardForm = document.getElementById("cardForm");

// دالة لإنشاء بطاقة جديدة
function createCard(title, content, imageUrl) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${imageUrl}" alt="${title}">
    <h4>${title}</h4>
    <p>${content}</p>
  `;
  cardContainer.appendChild(card);
}

// إضافة بطاقة من الفورم مع التحقق من صحة البيانات
cardForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("titleInput").value.trim();
  const content = document.getElementById("contentInput").value.trim();
  const imageUrl = document.getElementById("imageInput").value.trim();

  if (!title || !content || !imageUrl) {
    alert("Please fill in all fields!");
    return;
  }

  try { new URL(imageUrl); }
  catch { alert("Please enter a valid URL for the image!"); return; }

  if (title.length < 3 || content.length < 5) {
    alert("Title must be at least 3 characters and content at least 5 characters.");
    return;
  }

  createCard(title, content, imageUrl);
  cardForm.reset();
});

// جلب بيانات تجريبية من Unsplash بدون مفتاح API
fetchCardsBtn.addEventListener("click", () => {
  const demoData = [
    { title: "Mountain", content: "Beautiful mountain view", imageUrl: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Forest", content: "Green forest scenery", imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Beach", content: "Sunny beach day", imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "City", content: "Modern city skyline", imageUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Desert", content: "Golden sand dunes", imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" },
    { title: "Waterfall", content: "Majestic waterfall", imageUrl: "https://images.unsplash.com/photo-1504198453319-5ce911bafcde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400" }
  ];

  demoData.forEach(item => createCard(item.title, item.content, item.imageUrl));
});
