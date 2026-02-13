const hre = require("hardhat");

async function main() {
  console.log("Deploying ProductRegistry...");

  const ProductRegistry = await hre.ethers.getContractFactory("ProductRegistry");
  const contract = await ProductRegistry.deploy();

  await contract.waitForDeployment();

  console.log("Contract deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
