import { Provider } from "@/components/ui/provider"
import { Box, Heading } from '@chakra-ui/react'
import { Stack, Text } from "@chakra-ui/react"
import LifterInfo from "./components/MainComponents/LifterInfo"

function App() {

  return (
    <>
      <Provider>
        <Box p={6} bg="cyan.400" color="black" minH="100vh">
          <Box display='flex' justify="center">
            <Heading size='3xl'>🏋️</Heading>
            <Heading size="3xl" px="4" >Pull to Win</Heading>
          </Box>
          <Box my='4'>
            <Text textStyle="lg">A mini application that helps coaches figure out what their lifter needs
              to pull for the win in deadlifts!
            </Text>
          </Box>
          <LifterInfo/>
        </Box>
      </Provider>
    </>
  )
}

export default App
