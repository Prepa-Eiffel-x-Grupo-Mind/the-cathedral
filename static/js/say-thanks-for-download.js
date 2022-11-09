function sayThanksForDownload() {
  let boton = document.querySelector('a[download="The Cathedral"]');
  let downloadSection = document.querySelector("div.download");
  let p = document.createElement("p");
  p.className = "text";
  p.innerHTML = "Thanks for downloading";
  downloadSection.append(p);
  console.log(boton);
  boton.remove();
}
