// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract ProductRegistry {
    struct Product {
        string name;
        string description;
        address owner;
        uint256 createdAt;
        string imageUrl;
    }

    Product[] private products;

    function addProduct(
        string memory _name,
        string memory _description,
        string memory _imageUrl
    ) public {
        products.push(
            Product({
                name: _name,
                description: _description,
                owner: msg.sender,
                createdAt: block.timestamp,
                imageUrl: _imageUrl
            })
        );
    }

    function getAllProducts() public view returns (Product[] memory) {
        return products;
    }

    function getProductsCount() public view returns (uint256) {
        return products.length;
    }
}
