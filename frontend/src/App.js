import { BrowserRouter, Routes, Route } from "react-router-dom";
import Upload from "./pages/Upload";
import ChatPage from "./pages/chatpage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Upload />} />
        <Route path="/chat" element={<ChatPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;