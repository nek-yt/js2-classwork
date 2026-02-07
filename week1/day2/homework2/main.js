let body = document.querySelector(".bd")
body.style.marginTop = "300px"
console.log(body);

let color = document.querySelector(".color")
let btn = document.querySelector(".btn")
let colors = ["white","green","orange","gray","blue"]
let cnt = 0
btn.onclick = () => {
  body.style.background = colors[cnt];
  color.innerHTML = colors[cnt]
  cnt++
  if (cnt == colors.length) {cnt = 0}
}
console.log(btn)

