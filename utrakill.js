const iframe = document.getElementById("game-frame");
const loader = document.getElementById("loader");
const errorLink = document.getElementById("error-link");
const statusText = document.getElementById("status-text");

// 1. Success Handler
iframe.addEventListener("load", () => {
  loader.style.display = "none";
  iframe.style.display = "block";
});

// 2. Timeout / Connection Reset Handler
// If the loader is still visible after 8 seconds, 
// the server likely reset the connection.
setTimeout(() => {
  if (loader.style.display !== "none") {
    statusText.innerText = "Connection failed or took too long.";
    errorLink.style.display = "block";
    console.error("Iframe load timed out. The host may be blocking embedding.");
  }
}, 8000);
