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
import { BreedQuery, TraitFilters } from '../../types/breedQuery';
import { normalizeFilters } from './utils';

type NumericKeys = Exclude<keyof TraitFilters, 'weight' | 'lifeExpectancy'>;
type RangeKeys = Extract<keyof TraitFilters, 'weight' | 'lifeExpectancy'>;

interface Props {
  value: BreedQuery;
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: BreedQuery) => void;
  onClear: () => void;
}

const traitFields: { key: NumericKeys; label: string }[] = [
  { key: 'shedding', label: 'Shedding (1-5)' },
  { key: 'energy', label: 'Energy (1-5)' },
  { key: 'barking', label: 'Barking (1-5)' },
  { key: 'coatLength', label: 'Coat length (1-5)' },
  { key: 'goodWithChildren', label: 'Good with children (1-5)' },
];

const FilterPanel = ({ value, isOpen, onClose, onApply, onClear }: Props) => {
  const [draft, setDraft] = useState<TraitFilters>(normalizeFilters(value));

  useEffect(() => {
    setDraft(normalizeFilters(value));
  }, [value, isOpen]);

  const setNumeric = (key: NumericKeys, next?: number) => {
    setDraft((prev) => ({ ...prev, [key]: next }));
  };

  const setRange = (key: RangeKeys, bound: 'min' | 'max', next?: number) => {
    setDraft((prev) => ({
      ...prev,
      [key]: {
        ...(prev[key] || {}),
        [bound]: next,
      },
    }));
  };

  const handleApply = () => {
    const sanitized = normalizeFilters(draft);
    onApply(sanitized);
  };

  const handleClear = () => {
    setDraft({});
    onClear();
    onClose();
  };

  const renderNumberInput = (valueProp?: number, onChangeValue?: (val?: number) => void, ariaLabel?: string) => (
    <NumberInput
      value={valueProp ?? ''}
      min={1}
      max={5}
      step={1}
      onChange={(valString) => {
        const parsed = Number(valString);
        if (Number.isNaN(parsed)) {
          onChangeValue?.(undefined);
          return;
        }
        onChangeValue?.(parsed);
      }}
      aria-label={ariaLabel}
    >
      <NumberInputField />
    </NumberInput>
  );

  const renderRangeInput = (
    label: string,
    key: RangeKeys,
    placeholderMin: string,
    placeholderMax: string,
  ) => (
    <Stack spacing={2}>
      <FormLabel mb={0}>{label}</FormLabel>
      <HStack spacing={3} alignItems="center">
        <NumberInput
          value={draft[key]?.min ?? ''}
          min={0}
          max={999}
          onChange={(valString) => {
            const parsed = Number(valString);
            if (Number.isNaN(parsed)) {
              setRange(key, 'min', undefined);
              return;
            }
            setRange(key, 'min', parsed);
          }}
        >
          <NumberInputField placeholder={placeholderMin} aria-label={`${label} minimum`} />
        </NumberInput>
        <Text aria-hidden="true">to</Text>
        <NumberInput
          value={draft[key]?.max ?? ''}
          min={0}
          max={999}
          onChange={(valString) => {
            const parsed = Number(valString);
            if (Number.isNaN(parsed)) {
              setRange(key, 'max', undefined);
              return;
            }
            setRange(key, 'max', parsed);
          }}
        >
          <NumberInputField placeholder={placeholderMax} aria-label={`${label} maximum`} />
        </NumberInput>
      </HStack>
    </Stack>
  );

  return (
    <Drawer isOpen={isOpen} placement="right" onClose={onClose} size={{ base: 'full', md: 'sm' }}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton aria-label="Close filters" />
        <DrawerHeader>Filters</DrawerHeader>
        <DrawerBody>
          <Stack spacing={6}>
            {traitFields.map((trait) => (
              <FormControl key={trait.key}>
                <FormLabel>{trait.label}</FormLabel>
                {renderNumberInput(draft[trait.key], (val) => setNumeric(trait.key, val), trait.label)}
              </FormControl>
            ))}

            <Divider />

            {renderRangeInput('Weight (lbs)', 'weight', 'Min lbs', 'Max lbs')}
            {renderRangeInput('Life expectancy (years)', 'lifeExpectancy', 'Min yrs', 'Max yrs')}

            <HStack spacing={3} justifyContent="flex-end">
              <Button variant='ghost' onClick={handleClear} aria-label="Clear all filters">Clear all</Button>
              <Button colorScheme='teal' onClick={handleApply} aria-label="Apply filters">Apply</Button>
            </HStack>
          </Stack>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default FilterPanel;
