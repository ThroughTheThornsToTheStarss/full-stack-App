import { Badge, Box, Flex, Spinner, Text } from "@chakra-ui/react";
import { FaCheckCircle } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useColorModeValue } from "./color-mode";
import type { Todo } from "./TodoList";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { BASE_URL } from "../../App";

const TodoItem = ({ todo }: { todo: Todo }) => { 
  const queryClient = useQueryClient();
	const {mutate:updateTodo, isPending: isUpdating} = useMutation ({
		mutationKey: ["updateTodo"],
		mutationFn : async()=> {
			if(todo.completed)  return alert ("Todo is already completed")
				try {
					const res = await fetch (BASE_URL +`/todos/${todo._id}`, {
						method:"PATCH",
						
					});
					const data = await res.json();
					if(!res.ok) {
					throw new Error(data.error || "Something went wrong ");
				}
				return data; 	
				} catch (error) {
					console.log(error);
				}
		},
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["todos"]});
    },
	})

  const {mutate: deleteTodo, isPending: isDeleting} = useMutation({
    mutationKey: ["deleteTodo"],
    mutationFn: async () => {
      	try {
					const res = await fetch (BASE_URL +`/todos/${todo._id}`, {
						method:"DELETE",
						
					});
					const data = await res.json();
					if(!res.ok) {
					throw new Error(data.error || "Something went wrong ");
				}
				return data;
				} catch (error) {
					console.log(error);
				}
    }, 
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ["todos"]});
    },
  })
  const bg = useColorModeValue("white", "gray.800");
  const border = useColorModeValue("gray.200", "gray.700");
  const hover = useColorModeValue("gray.50", "gray.700");

  return (
    <Flex
      w="full"
      p={3}
      bg={bg}
      border="1px solid"
      borderColor={border}
      borderRadius="lg"
      alignItems="center"
      justifyContent="space-between"
      transition="0.2s"
      _hover={{ bg: hover }}
    >
      {/* LEFT SIDE */}
      <Flex alignItems="center" gap={3} flex={1}>
        <Text
          fontWeight="medium"
          color={todo.completed ? "green.400" : "yellow.400"}
          textDecoration={todo.completed ? "line-through" : "none"}
        >
          {todo.body}
        </Text>

        
      </Flex>

      {/* RIGHT SIDE */}
      <Flex gap={3} alignItems="center">
        <Badge colorScheme={todo.completed ? "green" : "yellow"}>
          {todo.completed ? "Done" : "In Progress"}
        </Badge>
        <Box color="green.400" cursor="pointer" onClick={()=>updateTodo()}>
          {!isUpdating && <FaCheckCircle size= {20}/>}
          {isUpdating && <Spinner size="sm"/>}

        </Box>
        <Box color="red.400" cursor="pointer" onClick={()=>deleteTodo()}>
          {!isDeleting && <MdDelete size={22} />}
          {isDeleting && <Spinner size="sm"/>}
        </Box>
      </Flex>
    </Flex>
  );
};

export default TodoItem;
