// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

contract HashPDFValidation {
    struct Document {
        string hashDocument;
        string path;
        uint256 idDocument;
    }

    Document[] public documents;
    uint256 private idDocument = 0;

    constructor() {
        setDocument("0", "0");
    }

    function setDocument(string memory _hashDocument, string memory _path)
        public
    {
        documents.push(
            Document({
                hashDocument: _hashDocument,
                path: _path,
                idDocument: idDocument
            })
        );
        idDocument++;
    }

    function getHashDocument(uint256 _idDocument)
        public
        view
        returns (string memory)
    {
        return documents[_idDocument].hashDocument;
    }

    function getPath(uint256 _idDocument) public view returns (string memory) {
        return documents[_idDocument].path;
    }

    function getAllDocuments() public view returns (Document[] memory) {
        return documents; 
    }
}
