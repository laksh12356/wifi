const data = {
  "Chennai": { total: 120, active: 95, usage: "72%" },
  "Madurai": { total: 60, active: 40, usage: "55%" },
  "Coimbatore": { total: 80, active: 70, usage: "78%" }
};

function searchDistrict() {
  const name = document.getElementById("districtInput").value;
  const result = data[name];

  if (result) {
    document.getElementById("districtName").innerText = name;
    document.getElementById("hotspots").innerText = result.total;
    document.getElementById("activeHotspots").innerText = result.active;
    document.getElementById("usage").innerText = result.usage;
  } else {
    alert("District not found");
  }
}

function logout() {
  localStorage.removeItem("login");
  window.location.href = "login.html";
}
