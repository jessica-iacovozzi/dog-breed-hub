import { Button, HStack, Image } from '@chakra-ui/react';
import ColorModeSwitch from './ColorModeSwitch';
import SearchInput from './SearchInput';
import logo from '/donut-dog-hub-icon.svg';

interface Props {
  onSearch: (searchText: string) => void;
  onOpenFilters: () => void;
}

const NavBar = ({ onSearch, onOpenFilters }:Props) => {
  return (
    <HStack padding='15px 20px' width='100%' gap={2}>
      <HStack>
        <Image src={logo} boxSize='75px' />
      </HStack>
      <SearchInput onSearch={onSearch} />
      <Button onClick={onOpenFilters} aria-label='Open filters' variant='outline'>
        Filters
      </Button>
      <ColorModeSwitch />
    </HStack>
  )
}

export default NavBar
