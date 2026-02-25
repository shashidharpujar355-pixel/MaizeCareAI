const fileInput = document.getElementById("fileInput");
const previewImage = document.getElementById("previewImage");
const resultCard = document.getElementById("resultCard");
const resultText = document.getElementById("resultText");

resultCard.style.display = "none";

fileInput.addEventListener("change", function () {
    const file = this.files[0];

    if (file) {
        previewImage.src = URL.createObjectURL(file);
        previewImage.style.display = "block";

        resultCard.style.display = "none";
    }
});

function predictImage() {

    const file = fileInput.files[0];

    if (!file) {
        alert("Please upload an image first.");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    fetch("/predict", {
        method: "POST",
        body: formData
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Server error");
        }
        return response.json();
    })
    .then(data => {
        console.log(data);

        resultCard.style.display = "block";
        resultText.innerHTML =
            "Detected Disease: <b>" + data.prediction + "</b>";
    })
    .catch(error => {
        console.error("Error:", error);
        alert("Prediction failed. Check backend.");
    });
}