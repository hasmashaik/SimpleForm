document.getElementById("resumeForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const formData = new FormData();
  formData.append("fullName", document.getElementById("fullName").value);
  formData.append("email", document.getElementById("email").value);
  formData.append("phone", document.getElementById("phone").value);
  formData.append("resume", document.getElementById("resume").files[0]);

  const response = await fetch("http://localhost:5000/upload", {
    method: "POST",
    body: formData
  });

  const result = await response.json();
  document.getElementById("message").innerHTML = result.message;
});
