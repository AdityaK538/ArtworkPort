// document.addEventListener("contextmenu", (event) => event.preventDefault());

document
  .querySelector(".navButtonStyle")
  .addEventListener("click", function () {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  });
