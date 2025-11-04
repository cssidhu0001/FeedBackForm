const url = "https://script.google.com/macros/s/AKfycbw0eyhk7LY0Syv5o0reXN-eISo42y5SXtXid6BH3MHuMk1wfZHgw0kZReWXFbVH8hC8dA/exec";

await fetch(url, {
method: "POST",
body: JSON.stringify(fullData),
mode: "no-cors",
headers: { "Content-Type": "application/json" },
});
