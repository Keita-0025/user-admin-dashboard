import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";

export default function App() {
  return (
    <ChakraProvider>
      <BrowserRouter>
        <div>User Admin Dashboard</div>
      </BrowserRouter>
    </ChakraProvider>
  );
}
