const progressForm = document.getElementById("progressForm");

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
      "http://localhost:5000/progress",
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

    const data = await response.json();

    console.log(data);

    alert("Progress added successfully!");

    progressForm.reset();

  } catch (error) {

    console.log(error);

    alert("Something went wrong!");

  }
});

