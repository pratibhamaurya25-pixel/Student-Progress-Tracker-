
const progressList = document.getElementById("progressList");

async function loadProgress() {

  try {

    const response = await fetch(
      "http://localhost:5000/progress"
    );

    const progress = await response.json();

    progressList.innerHTML = "";

    progress.forEach((item) => {

      const card = document.createElement("div");

      card.innerHTML = `
        <h3>${item.studentName}</h3>

        <p>
          Course: ${item.courseName}
        </p>

        <p>
          Completion: ${item.completionPercentage}%
        </p>

        <p>
          Last Updated: ${item.lastUpdated}
        </p>
      `;

      progressList.appendChild(card);

    });

  } catch (error) {

    console.log(error);

    progressList.innerHTML =
      "<p>Unable to load progress.</p>";

  }
}

loadProgress();

