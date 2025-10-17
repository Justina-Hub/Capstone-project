const apiKey = "5byEN9XbiICkb00++segYg==TLuskMPJMToRaRNF";
const searchBtn = document.getElementById("searchBtn");
const resultContainer = document.getElementById("resultContainer");
const loader = document.getElementById("loader");

searchBtn.addEventListener("click", async () => {
  const query = document.getElementById("foodInput").value.trim();
  if (!query) return alert("Please enter a food item!");

  resultContainer.innerHTML = "";
  loader.classList.remove("hidden");

  try {
    const response = await fetch(
      `https://api.api-ninjas.com/v1/nutrition?query=${encodeURIComponent(query)}`,
      { headers: { "X-Api-Key": apiKey } }
    );

    const data = await response.json();
    loader.classList.add("hidden");

    if (!data.length) {
      resultContainer.innerHTML = `<p>No nutrition data found for "${query}".</p>`;
      return;
    }

    data.forEach(item => {
      const card = document.createElement("div");
      card.classList.add("nutrition-card");
      card.innerHTML = `
        <h3>${item.name.toUpperCase()}</h3>
        <p><strong>Calories:</strong> ${item.calories} kcal</p>
        <p><strong>Protein:</strong> ${item.protein_g} g</p>
        <p><strong>Carbs:</strong> ${item.carbohydrates_total_g} g</p>
        <p><strong>Fat:</strong> ${item.fat_total_g} g</p>
        <p><strong>Fiber:</strong> ${item.fiber_g} g</p>
        <p><strong>Sugar:</strong> ${item.sugar_g} g</p>
      `;
      resultContainer.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    loader.classList.add("hidden");
    resultContainer.innerHTML = "<p>Error fetching data. Please try again later.</p>";
  }
});
