document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = this;
  const formData = new FormData(form);

  fetch("https://dummy.wookaao.com/contact.php", {
    method: "POST",
    body: formData
  })
    .then(res => res.text())
    .then(data => {
      document.getElementById("response").innerHTML = data;
      form.reset(); // Clear form after success
    })
    .catch((err) => {
      console.error("Fetch error:", err);
      document.getElementById("response").innerHTML = `
        <div style='
          background-color:#ffe0e0; 
          color:#a10000; 
          padding:12px 15px; 
          border-radius:8px; 
          font-weight:500; 
          border:1px solid #f5a0a0;'
        >❌ Something went wrong while sending the message!</div>`;
    });
});
