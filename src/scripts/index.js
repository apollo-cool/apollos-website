const title_image = document.getElementById("title-image");

function onTitleImgClick() {
  window.location.href = "/";
}

function main() {
  if (title_image) {
    title_image.addEventListener("click", onTitleImgClick);
  }
}

main();
