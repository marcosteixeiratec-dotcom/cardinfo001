document.querySelectorAll(".btn").forEach((btn, i) => {

  // entrada animada
  btn.style.opacity = "0";
  btn.style.transform = "translateY(20px)";

  setTimeout(() => {
    btn.style.transition = "all 0.4s ease";
    btn.style.opacity = "1";
    btn.style.transform = "translateY(0)";
  }, i * 120);

  // efeito toque
  btn.addEventListener("click", () => {
    if (navigator.vibrate) navigator.vibrate(10);

    btn.style.transform = "scale(0.92)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 120);
  });

});