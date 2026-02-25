import { HStack, Image, IconButton, Tooltip } from '@chakra-ui/react';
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
      <Tooltip label="Open filters" placement="bottom">
        <IconButton 
          aria-label='Open filters'
          icon={<span aria-hidden="true">⚙️</span>}
          onClick={onOpenFilters}
          variant='outline'
        />
      </Tooltip>
      <ColorModeSwitch />
    </HStack>
  )
}

export default NavBar
