function loadComponent(id, path) {
    return fetch(path)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load ${path}`);
            }
            return response.text();
        })
        .then(data => {
            const target = document.getElementById(id);
            if (!target) throw new Error(`Missing #${id} in this page`);
            target.innerHTML = data;
        });
}

Promise.all([
    loadComponent("header", "src/components/header.html"),
    loadComponent("footer", "src/components/footer.html"),
    loadComponent("cart", "src/components/cart.html")
]).then(() => {
    import("./script.js");
}).catch(error => {
    console.error("Component Error:", error);
});