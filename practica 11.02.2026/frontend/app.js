const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

const abi = [
  "function getAllProducts() view returns (tuple(string name, string description, address owner, uint256 createdAt, string imageUrl)[])"
];

async function loadProducts() {
    const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
    const contract = new ethers.Contract(contractAddress, abi, provider);

    const products = await contract.getAllProducts();
    const table = document.getElementById("products");
    table.innerHTML = "";

    products.forEach(p => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${p.name}</td>
            <td>${p.description}</td>
            <td>${p.owner}</td>
            <td>${new Date(Number(p.createdAt) * 1000).toLocaleString()}</td>
            <td><img src="${p.imageUrl}" width="80"></td>
        `;
        table.appendChild(row);
    });
}

window.onload = loadProducts;
