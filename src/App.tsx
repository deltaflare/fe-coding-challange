import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./screens/Home";
import PageContainer from "./components/Layout/PageContainer";

const App = () => {
  return (
    <div className="interview-challange-app">
      <BrowserRouter>
        <Routes>
          <Route element={<PageContainer />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
