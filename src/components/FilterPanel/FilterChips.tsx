import { HStack, Tag, TagLabel, TagCloseButton, Button } from '@chakra-ui/react';
import { TraitFilters } from '../../types/breedQuery';

interface Props {
  filters: TraitFilters;
  onRemove: (key: keyof TraitFilters) => void;
  onClearAll: () => void;
}

const formatRange = (label: string, range?: { min?: number; max?: number }, unit?: string) => {
  if (!range) return '';
  const { min, max } = range;
  if (min === undefined && max === undefined) return '';
  if (min !== undefined && max !== undefined) return `${label}: ${min}${unit || ''}–${max}${unit || ''}`;
  if (min !== undefined) return `${label}: ≥${min}${unit || ''}`;
  if (max !== undefined) return `${label}: ≤${max}${unit || ''}`;
  return '';
};

const FilterChips = ({ filters, onRemove, onClearAll }: Props) => {
  const chips: { key: keyof TraitFilters; label: string }[] = [];

  if (filters.shedding !== undefined) chips.push({ key: 'shedding', label: `Shedding: ${filters.shedding}/5` });
  if (filters.energy !== undefined) chips.push({ key: 'energy', label: `Energy: ${filters.energy}/5` });
  if (filters.barking !== undefined) chips.push({ key: 'barking', label: `Barking: ${filters.barking}/5` });
  if (filters.coatLength !== undefined) chips.push({ key: 'coatLength', label: `Coat length: ${filters.coatLength}/5` });
  if (filters.goodWithChildren !== undefined) chips.push({ key: 'goodWithChildren', label: `Kids: ${filters.goodWithChildren}/5` });
  const weightLabel = formatRange('Weight', filters.weight, 'lbs');
  if (weightLabel) chips.push({ key: 'weight', label: weightLabel });
  const lifeLabel = formatRange('Life expectancy', filters.lifeExpectancy, 'yrs');
  if (lifeLabel) chips.push({ key: 'lifeExpectancy', label: lifeLabel });

  if (chips.length === 0) return null;

  return (
    <HStack spacing={2} wrap="wrap" paddingX={4} marginBottom={4} aria-label="Active filters">
      {chips.map((chip) => (
        <Tag key={chip.label} size='md' variant='solid' colorScheme='teal'>
          <TagLabel>{chip.label}</TagLabel>
          <TagCloseButton aria-label={`Remove ${chip.label}`} onClick={() => onRemove(chip.key)} />
        </Tag>
      ))}
      <Button size='sm' variant='ghost' onClick={onClearAll} aria-label='Clear all filters'>Clear all</Button>
    </HStack>
  );
};

export default FilterChips;
