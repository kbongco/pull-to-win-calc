import { Box, Heading } from "@chakra-ui/react";
import { Text } from "@chakra-ui/react"

export default function LifterInfo() {
  return (
    <>
      <Box bg='green.300' color='black' borderRadius="md" columns={2} height="500px" >
        <Box width='200px'>
          <Text textStyle='lg'>Enter your opp information</Text>
        </Box>
      </Box>
    </>
  )
}