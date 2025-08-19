# PDF Blockchain Notarization App

This project provides a decentralized application (dApp) for notarizing PDF documents using blockchain technology. It allows users to generate unique cryptographic hashes of their PDF files, store these hashes on an Ethereum-compatible blockchain (Sepolia Testnet), and save the original PDF files to a backend server. The application ensures document integrity and provides a verifiable record of a document's existence at a specific time.

## ✨ Features

*   **PDF Hash Generation:** Generate SHA-256 cryptographic hashes directly in the browser from uploaded PDF files.
*   **Blockchain Notarization:** Store the generated document hashes on the Sepolia Test Network using a Solidity smart contract.
*   **Duplicate Hash Prevention:** The smart contract prevents the registration of the same document hash twice, ensuring uniqueness.
*   **Document Storage:** Upload PDF files to a Node.js backend server for persistent storage.
*   **Wallet Integration:** Connects with MetaMask for seamless blockchain interactions and transaction signing.
*   **View All Notarized Documents:** Retrieve and list all previously notarized document hashes and their associated paths from the blockchain.

## 🚀 Technologies Used

This project is built with a combination of frontend, backend, and blockchain technologies:

### Frontend (Client)

*   **React:** A JavaScript library for building user interfaces.
*   **Ethers.js (^6.15.0):** A complete library for interacting with the Ethereum blockchain, including wallet connections, contract interactions, and transaction signing.
*   **Web3.js (^4.16.0):** Another popular library for Ethereum interactions (though `ethers.js` is primarily used for contract calls in the current setup, `web3.js` is included as a dependency).
*   **HTML5 & CSS3:** For structuring and styling the web application.
*   **Web Cryptography API:** Used for secure, client-side hash generation.

### Backend (Server)

*   **Node.js:** A JavaScript runtime for server-side logic.
*   **Express:** A fast, unopinionated, minimalist web framework for Node.js.
*   **Multer:** A Node.js middleware for handling `multipart/form-data`, primarily used for file uploads.

### Smart Contract

*   **Solidity (^0.8.13):** The primary language for writing Ethereum smart contracts.
*   **HashPDFValidation:** The smart contract that manages document hashes and their associated metadata on the blockchain.

### Development & Tools

*   **npm:** Node Package Manager for managing project dependencies.
*   **Create React App:** A comfortable environment for building new single-page React applications.
*   **MetaMask:** A browser extension wallet used as the Web3 provider for interacting with the blockchain.

## 📁 Project Structure

The repository is organized into three main directories:

*   `contracts/`: Contains the Solidity smart contract (`HashPDFValidation.sol`) definitions.
*   `client/`: Houses the React frontend application.
*   `server/`: Contains the Node.js backend server for handling file uploads.

## ⚙️ Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Before you begin, ensure you have the following installed:

*   [Node.js](https://nodejs.org/en/download/) (LTS version recommended)
*   [npm](https://www.npmjs.com/get-npm) (comes with Node.js)
*   [MetaMask Browser Extension](https://metamask.io/download/) configured with access to the **Sepolia Test Network**.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/your-repo-name.git # Replace with your actual repo URL
    cd your-repo-name
    ```

2.  **Install Frontend Dependencies:**

    ```bash
    cd client
    npm install
    ```

3.  **Install Backend Dependencies:**

    ```bash
    cd ../server
    npm install
    ```

### Smart Contract Deployment

This step is critical. You need to deploy the `HashPDFValidation` smart contract to the Sepolia Test Network.

1.  **Compile your contract:** Use a tool like [Hardhat](https://hardhat.org/docs/getting-started) or [Remix IDE](https://remix.ethereum.org/) to compile `contracts/HashPDFValidation.sol`.
2.  **Deploy to Sepolia:** Using your preferred deployment method (e.g., Hardhat script, Remix's "Deploy & Run Transactions" tab with "Injected Provider - MetaMask" selected on Sepolia network), deploy `HashPDFValidation.sol`.
3.  **Obtain Contract Details:** After successful deployment, note down the **exact deployed contract address** and its **Application Binary Interface (ABI)**.

### Environment Variables (.env)

The frontend requires environment variables for the contract address and ABI.

1.  **Create a `.env` file** in the `client/` directory:

    ```bash
    cd client
    touch .env
    ```

2.  **Add your contract details** to `client/.env`. Replace `YOUR_CONTRACT_ADDRESS` with the address from your deployment, and `YOUR_MINIFIED_CONTRACT_ABI` with the ABI (minified into a single line).

    ```dotenv
    REACT_APP_CONTRACT_ADDRESS=YOUR_CONTRACT_ADDRESS
    REACT_APP_CONTRACT_ABI=YOUR_MINIFIED_CONTRACT_ABI
    ```

    *   **Important Note on ABI:** The `REACT_APP_CONTRACT_ABI` must be a single, continuous line of JSON. You may need to use an online JSON minifier to achieve this. Example of a minified ABI:
        ```json
        [{"inputs":[{"internalType":"string","name":"_hashDocument","type":"string"},{"internalType":"string","name":"_path","type":"string"}],"name":"setDocument","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],"name":"documents","outputs":[{"internalType":"string","name":"hashDocument","type":"string"},{"internalType":"string","name":"path","type":"string"},{"internalType":"uint256","name":"idDocument","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"getAllDocuments","outputs":[{"components":[{"internalType":"string","name":"hashDocument","type":"string"},{"internalType":"string","name":"path","type":"string"},{"internalType":"uint256","name":"idDocument","type":"uint256"}],"internalType":"struct HashPDFValidation.Document[]","name":"","type":"tuple[]"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"_idDocument","type":"uint256"}],"name":"getHashDocument","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"_idDocument","type":"uint256"}],"name":"getPath","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"string","name":"_hash","type":"string"}],"name":"isHashRegistered","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"}]
        ```

### Running the Application

1.  **Start the Backend Server:**
    Open a new terminal window or tab.
    ```bash
    cd server
    npm start
    ```
    The server should start on `http://localhost:3001`.

2.  **Start the Frontend Application:**
    Open another terminal window or tab.
    ```bash
    cd client
    npm start
    ```
    The React app should open in your default browser at `http://localhost:3000`.

## 🖥️ Usage

1.  **Connect Wallet:** Click the "Connect Wallet" button and approve the connection via MetaMask. Ensure MetaMask is connected to the **Sepolia Test Network**.
2.  **Select PDF Document:** Click "Choose File" and select a PDF document from your computer.
3.  **Generate Hash:** Click the "Generate Hash" button. The SHA-256 hash of your PDF will be displayed.
4.  **Store Hash on Blockchain:** Click "Store Hash on Blockchain". MetaMask will prompt you to confirm the transaction. Approve it to notarize your document.
    *   If the hash already exists on the blockchain, the application will notify you.
5.  **Upload File to Server:** Click "Upload File to Server" to send the selected PDF to the Node.js backend for storage.
6.  **List All Documents:** Click "List All Documents" to fetch and display all document hashes and paths currently stored on the blockchain by your contract.

## 🤝 Contributing

Feel free to open issues or submit pull requests. All contributions are welcome!

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
