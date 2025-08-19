import React from 'react'; // Import React
import './App.css';
import FileUpload from './components/FileUpload'; // Import your FileUpload component

function App() {
  return (
    <div className="App">
      <header className="App-header">
        {/* Remove the existing boilerplate content and render your FileUpload component */}
        <h1>PDF Blockchain Notarization</h1>
        <FileUpload />
      </header>
    </div>
  );
}

export default App;
