import { Grid, GridItem } from "@chakra-ui/react"
import NavBar from "./components/NavBar"

function App() {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
      gridTemplateColumns={{
        base: "1fr",
        lg: "200px 1fr", // Gives the aside column a fixed width on large screens
      }}
    >
      <GridItem area="nav">
        <NavBar></NavBar>
      </GridItem>

      {/* Hide on base screens, show as a block on lg screens */}
      <GridItem area="aside" bg="gold" display={{ base: "none", lg: "block" }}>
        aside
      </GridItem>

      <GridItem area="main" bg="blue">
        main
      </GridItem>
    </Grid>
  )
}

export default App
