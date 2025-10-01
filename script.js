document.addEventListener("DOMContentLoaded", function () {
  const content = document.getElementById("content");
  const links = [
    "calculator",
    "countdown timer",
    "qr code",
    "convert css color",
  ];

  links.sort();
  links.forEach((item) => {
    const link = document.createElement("a");
    // link.href = `/${item.replace(" ", "_")}/`;
    link.href = `/${item.replace(/\s+/g, "_")}/`;
    link.textContent = item;
    content.appendChild(link);
  });
});
