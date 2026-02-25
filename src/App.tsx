import { Box, Grid, GridItem, useDisclosure } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import DogBreedGrid from "./components/DogBreedGrid";
import DogBreedHeading from "./components/DogBreedHeading";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import SkipLinks from "./components/SkipLinks";
import FilterPanel from "./components/FilterPanel";
import {
  BreedQuery,
  DEFAULT_TRAIT_FILTERS,
  TraitFilters,
} from "./types/breedQuery";
import { parseQueryToFilters, syncQueryString } from "./utils/filterParams";

function App() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const initialFilters = useMemo(() => parseQueryToFilters(DEFAULT_TRAIT_FILTERS), []);
  const [breedQuery, setBreedQuery] = useState<BreedQuery>({
    searchText: initialFilters.searchText,
    traitFilters: initialFilters.traitFilters,
  });

  useEffect(() => {
    syncQueryString(breedQuery);
  }, [breedQuery]);

  const handleSearch = (searchText: string) => {
    setBreedQuery((prev) => ({ ...prev, searchText }));
  };

  const handleFiltersChange = (traitFilters: TraitFilters) => {
    setBreedQuery((prev) => ({ ...prev, traitFilters }));
  };

  return (
    <Box position="relative">
      <SkipLinks />
      <Grid templateAreas={`"nav"
                          "header"
                          "main"`}
          templateColumns="fr"
          gap='2'>
        <GridItem area="nav">
          <nav id="navigation" aria-label="Main Navigation">
            <NavBar onSearch={handleSearch} onOpenFilters={onOpen} />
          </nav>
        </GridItem>
        <GridItem area="header" margin={4}>
          <Header />
        </GridItem>
        <GridItem area="main">
          <main id="main-content" tabIndex={-1}>
            <DogBreedHeading breedQuery={breedQuery} />
            <DogBreedGrid breedQuery={breedQuery} />
          </main>
        </GridItem>
      </Grid>
      <FilterPanel
        isOpen={isOpen}
        onClose={onClose}
        value={breedQuery}
        onChange={handleFiltersChange}
      />
    </Box>
  )
}

export default App;
