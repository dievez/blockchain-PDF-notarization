import React, { useState } from 'react';
import { BrowserProvider, Contract } from 'ethers';

// --- Using Environment Variables ---
const contractAddress = process.env.REACT_APP_CONTRACT_ADDRESS;
const contractABI = JSON.parse(process.env.REACT_APP_CONTRACT_ABI || '[]');
// --- End Environment Variables ---

function FileUpload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileHash, setFileHash] = useState(null);
  const [account, setAccount] = useState(null);
  const [transactionStatus, setTransactionStatus] = useState('');
  const [allDocuments, setAllDocuments] = useState([]);

  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setFileHash(null);
    setTransactionStatus('');
    setAllDocuments([]);
  };

  const handleGenerateHash = async () => {
    if (!selectedFile) {
      console.log('No file selected for hashing');
      return;
    }

    try {
      const fileData = await selectedFile.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', fileData);

      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');

      setFileHash(hashHex);
      console.log('File hash generated:', hashHex);

    } catch (error) {
      console.error('Error generating file hash:', error);
      setFileHash(null);
    }
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAccount(accounts[0]);
        console.log('Connected to MetaMask with account:', accounts[0]);
      } catch (error) {
        console.error('Error connecting to MetaMask:', error);
      }
    } else {
      console.log('MetaMask not detected. Please install MetaMask.');
    }
  };

  const storeHashOnBlockchain = async () => {
    if (!account) {
      setTransactionStatus('Please connect your wallet.');
      return;
    }
    if (!fileHash) {
      setTransactionStatus('Please generate the file hash first.');
      return;
    }
    if (!selectedFile) {
        setTransactionStatus('No file selected to get its name/path.');
        return;
    }

    if (!contractAddress || contractABI.length === 0) {
        setTransactionStatus('Error: Contract address or ABI not configured. Check your .env file.');
        console.error('Contract address or ABI environment variables are missing or empty.');
        return;
    }

    if (!window.ethereum) {
        setTransactionStatus('MetaMask (or other Web3 provider) not detected. Please install and enable it.');
        console.error('window.ethereum is not defined. MetaMask might not be installed or enabled.');
        return;
    }

    setTransactionStatus('Checking for duplicate hash...');
    try {
      const provider = new BrowserProvider(window.ethereum);
      // For checking, we only need the provider to read state
      const documentHasherContractRead = new Contract(contractAddress, contractABI, provider);

      // New: Check if hash already exists
      const hashExists = await documentHasherContractRead.isHashRegistered(fileHash);
      if (hashExists) {
        setTransactionStatus('Error: This document hash is already registered on the blockchain.');
        console.error('Duplicate hash detected:', fileHash);
        return; // Stop the process
      }

      setTransactionStatus('Hash is unique. Sending transaction...');
      const signer = await provider.getSigner(); // Get signer for writing transaction
      const documentHasherContractWrite = new Contract(contractAddress, contractABI, signer);

      const documentPath = selectedFile.name;
      const transaction = await documentHasherContractWrite.setDocument(fileHash, documentPath);
      console.log('Transaction sent:', transaction.hash);
      setTransactionStatus(`Transaction sent: ${transaction.hash}. Waiting for confirmation...`);

      await transaction.wait();
      console.log('Transaction confirmed!');
      setTransactionStatus('Transaction confirmed! Hash stored on blockchain.');

    } catch (error) {
      console.error('Error storing hash on blockchain:', error);
      setTransactionStatus(`Error: ${error.message || 'Failed to send transaction.'}`);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      console.log('No file selected');
      return;
    }

    const formData = new FormData();
    formData.append('pdfFile', selectedFile);

    try {
      const response = await fetch('http://localhost:3001/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        console.log('File uploaded successfully to server');
      } else {
        console.error('File upload failed to server');
      }
    } catch (error) {
      console.error('Error during file upload to server:', error);
    }
  };

  const handleListAllDocuments = async () => {
    if (!account) {
      setTransactionStatus('Please connect your wallet to list documents.');
      return;
    }
    if (!window.ethereum) {
      setTransactionStatus('MetaMask not detected.');
      return;
    }
    if (!contractAddress || contractABI.length === 0) {
        setTransactionStatus('Error: Contract address or ABI not configured.');
        return;
    }

    setTransactionStatus('Fetching documents...');
    try {
      const provider = new BrowserProvider(window.ethereum);
      const documentHasherContract = new Contract(contractAddress, contractABI, provider);

      // Removed debugging calls for getHashDocument(0) as the underlying issue was deployment.
      // Now that it's working, we can proceed directly to getAllDocuments.
      const documents = await documentHasherContract.getAllDocuments();
      setAllDocuments(documents);
      setTransactionStatus('Documents fetched successfully!');
      console.log('All documents:', documents);

    } catch (error) {
      console.error('Error fetching all documents:', error);
      setTransactionStatus(`Error fetching documents: ${error.message || 'Failed to fetch.'}`);
    }
  };


  return (
    <div>
      <h2>Upload PDF Document</h2>
      <input type="file" accept=".pdf" onChange={handleFileChange} />

      {selectedFile && (
        <>
          <p>Selected file: {selectedFile.name}</p>
          <button onClick={handleGenerateHash} disabled={!selectedFile}>Generate Hash</button>
        </>
      )}

      {fileHash && (
        <>
          <p>File Hash: {fileHash}</p>
          <button onClick={storeHashOnBlockchain} disabled={!account || !fileHash}>
            Store Hash on Blockchain
          </button>
        </>
      )}

      {transactionStatus && <p>Status: {transactionStatus}</p>}

      <button onClick={handleUpload} disabled={!selectedFile}>Upload File to Server</button>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <p>Connected Account: {account}</p>
      )}

      <button onClick={handleListAllDocuments} disabled={!account}>List All Documents</button>

      {allDocuments.length > 0 && (
        <div>
          <h3>All Stored Documents:</h3>
          <ul>
            {allDocuments.map((doc, index) => (
              <li key={index}>
                ID: {doc.idDocument.toString()}, Hash: {doc.hashDocument}, Path: {doc.path}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default FileUpload;
