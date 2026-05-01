'use client'

import { ChakraProvider, defaultSystem } from '@chakra-ui/react'
import * as React from 'react'
import { ColorModeProvider, type ColorModeProviderProps } from './color-mode'

export function Provider(props: { children: React.ReactNode } & ColorModeProviderProps) {
  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
