let str = "";
let btn = document.querySelectorAll(".btn");

// Inplace of making varriables like below i can just use the value by directly using document.querySelector....  eg.
// document.querySelector("#input").value = str;
// let input = document.querySelector("#input");

btn.forEach(function (button) {
  button.addEventListener("click", function (e) {
    // console.log("button clicked");
    let value = e.target.innerHTML;
    if (value === "=") {
      try {
        str = eval(str);
      } catch {
        str = "Error";
      }
    } else if (value === "C") {
      str = "";
    } else if (value === "←") {
      str = str.slice(0, -1);
    } else {
      str += value;
    }

    document.querySelector("#input").value = str;
  });
});
