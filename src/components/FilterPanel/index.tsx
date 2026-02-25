import {
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
  DrawerCloseButton,
  Stack,
  HStack,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  Button,
  Divider,
  Text,
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { BreedQuery, TraitFilters, TRAIT_KEYS, DEFAULT_TRAIT_FILTERS } from '../../types/breedQuery';
import { resetTraitFilters } from '../../utils/filterParams';

interface Props {
  value: BreedQuery;
  isOpen: boolean;
  onClose: () => void;
  onChange: (traitFilters: TraitFilters) => void;
}

const traitLabels: Record<string, string> = {
  energy: 'Energy',
  barking: 'Barking',
  shedding: 'Shedding',
  grooming: 'Grooming',
  trainability: 'Trainability',
  playfulness: 'Playfulness',
  protectiveness: 'Protectiveness',
  good_with_children: 'Kid friendly',
  good_with_other_dogs: 'Dog friendly',
  good_with_strangers: 'Stranger friendly',
};

const clamp = (value: number, min = 0, max = 5) => Math.min(Math.max(value, min), max);

const FilterPanel = ({ value, isOpen, onClose, onChange }: Props) => {
  const [localFilters, setLocalFilters] = useState<TraitFilters>(value.traitFilters || DEFAULT_TRAIT_FILTERS);

  useEffect(() => {
    setLocalFilters(value.traitFilters || DEFAULT_TRAIT_FILTERS);
  }, [value.traitFilters]);

  const updateRange = (key: keyof TraitFilters, field: 'min' | 'max', input: string) => {
    const numericValue = clamp(Number(input));
    setLocalFilters((prev) => {
      const nextRange = { ...prev[key], [field]: numericValue };
      if (nextRange.min > nextRange.max) {
        nextRange.min = numericValue;
        nextRange.max = numericValue;
      }
      return { ...prev, [key]: nextRange };
    });
  };

  const handleApply = () => {
    onChange(localFilters);
  };

  const handleClear = () => {
    const reset = resetTraitFilters();
    setLocalFilters(reset);
    onChange(reset);
    onClose();
  };

  return (
    <Drawer isOpen={isOpen} placement="left" onClose={onClose} size="md">
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader>Filter breeds</DrawerHeader>
        <DrawerBody>
          <Stack spacing={4} role="form" aria-label="Filter dog breeds by traits">
            {TRAIT_KEYS.map((key) => {
              const range = localFilters[key] || DEFAULT_TRAIT_FILTERS[key];
              return (
                <FormControl key={key}>
                  <FormLabel>{traitLabels[key]}</FormLabel>
                  <HStack>
                    <NumberInput
                      value={range.min}
                      min={0}
                      max={5}
                      onChange={(valueString) => updateRange(key, 'min', valueString)}
                      aria-label={`${traitLabels[key]} minimum`}
                    >
                      <NumberInputField />
                    </NumberInput>
                    <Text as="span">to</Text>
                    <NumberInput
                      value={range.max}
                      min={0}
                      max={5}
                      onChange={(valueString) => updateRange(key, 'max', valueString)}
                      aria-label={`${traitLabels[key]} maximum`}
                    >
                      <NumberInputField />
                    </NumberInput>
                  </HStack>
                </FormControl>
              );
            })}
            <Divider />
            <HStack justify="space-between">
              <Button onClick={handleClear} variant="outline" aria-label="Clear all filters">
                Clear all
              </Button>
              <Button onClick={handleApply} colorScheme="blue" aria-label="Apply filters">
                Apply
              </Button>
            </HStack>
          </Stack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default FilterPanel;
