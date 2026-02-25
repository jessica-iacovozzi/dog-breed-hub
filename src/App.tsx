import { Box, Grid, GridItem, useDisclosure } from "@chakra-ui/react";
import { useEffect, useMemo, useState } from "react";
import DogBreedGrid from "./components/DogBreedGrid";
import DogBreedHeading from "./components/DogBreedHeading";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import SkipLinks from "./components/SkipLinks";
import FilterPanel from "./components/FilterPanel/FilterPanel";
import FilterChips from "./components/FilterPanel/FilterChips";
import { BreedQuery, TraitFilters } from "./types/breedQuery";
import { fromSearchParams, loadFilters, saveFilters, toSearchParams } from "./components/FilterPanel/utils";

function App() {
  const [breedQuery, setBreedQuery] = useState<BreedQuery>({});
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initial = { ...loadFilters(), ...fromSearchParams(new URLSearchParams(window.location.search)) };
    setBreedQuery(initial);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const params = toSearchParams(breedQuery);
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", nextUrl);
    saveFilters(breedQuery);
  }, [breedQuery, hydrated]);

  const activeFilters: TraitFilters = useMemo(() => {
    const { searchText, sortOrder, ...filters } = breedQuery;
    return filters;
  }, [breedQuery]);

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
            <NavBar 
              onSearch={(searchText) => setBreedQuery({ ...breedQuery, searchText })}
              onOpenFilters={onOpen}
            />
          </nav>
        </GridItem>
        <GridItem area="header" margin={4}>
          <Header />
        </GridItem>
        <GridItem area="main">
          <main id="main-content" tabIndex={-1}>
            <DogBreedHeading breedQuery={breedQuery} />
            <FilterChips 
              filters={activeFilters}
              onClearAll={() => setBreedQuery({ searchText: breedQuery.searchText })}
              onRemove={(key: keyof TraitFilters) => setBreedQuery(prev => {
                const next = { ...prev } as Record<string, unknown>;
                delete next[key];
                return next as BreedQuery;
              })}
            />
            <FilterPanel 
              value={breedQuery}
              isOpen={isOpen}
              onClose={onClose}
              onApply={(filters: BreedQuery) => {
                setBreedQuery({ ...breedQuery, ...filters });
                onClose();
              }}
              onClear={() => setBreedQuery({ searchText: breedQuery.searchText })}
            />
            <DogBreedGrid breedQuery={breedQuery} />
          </main>
        </GridItem>
      </Grid>
    </Box>
  )
}

export default App;
