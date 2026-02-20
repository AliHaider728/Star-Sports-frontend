if (result.auth && result.user) {
  localStorage.setItem("register", JSON.stringify(result.user));
  localStorage.setItem("token", result.auth);
  window.dispatchEvent(new Event("storage"));

  setShowLoader(true);
  setTimeout(() => navigate("/"), 2000);
} else {
  alert(result.result || "Registration failed");
}
