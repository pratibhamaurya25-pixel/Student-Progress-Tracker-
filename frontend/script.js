
const progressForm = document.getElementById("progressForm");

const API_URL = "https://student-progress-tracker-u8qg.onrender.com";

progressForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const studentName =
    document.getElementById("studentName").value;

  const courseName =
    document.getElementById("courseName").value;

  const completionPercentage =
    document.getElementById("completionPercentage").value;

  try {
    const response = await fetch(
      `${API_URL}/progress`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          studentName,
          courseName,
          completionPercentage
        })
      }
    );

    if (!response.ok) {
      throw new Error("Failed to add student progress");
    }

    const data = await response.json();

    console.log(data);

    alert("Progress added successfully!");

    progressForm.reset();

  } catch (error) {
    console.log(error);

    alert("Something went wrong!");
  }
});
