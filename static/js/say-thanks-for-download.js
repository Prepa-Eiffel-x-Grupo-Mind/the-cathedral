function sayThanksForDownload() {
  let downloadButton = document.querySelector('a[download="The Cathedral"]');
  let downloadSection = document.querySelector("div.download");
  let p = document.createElement("p");
  p.className = "thanks";
  p.innerHTML = "Thanks for downloading";
  downloadSection.append(p);
  console.log(downloadButton);
  downloadButton.remove();
}
