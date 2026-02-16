import { Box, Container, Stack } from "@chakra-ui/react";
import Navbar from "./components/ui/Navbar";
import { useColorModeValue } from "./components/ui/color-mode";
import TodoForm from "./components/ui/TodoForm";
import TodoList from "./components/ui/TodoList";
export const BASE_URL = import.meta.env.Mode == "development" ? "http://localhost:5000/api": "/api";
function App() {
  const bg = useColorModeValue("gray.200", "gray.900");

  return (
    <Box minH="100vh" bg={bg}>
      <Navbar />

      <Container maxW="900px" w="full" px={100}>
       <Stack mt={4} gap={4} w="full" align="stretch">
          <TodoForm />
          <TodoList />
        </Stack>
      </Container>
    </Box>
  );
}

export default App;
