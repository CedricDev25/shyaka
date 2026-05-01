/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Box, Container, Flex, Heading, Spacer, Stack, Tabs, Text } from '@chakra-ui/react';
import { FinancialProvider } from './context/FinancialContext';
import { NexusDashboard } from './components/NexusDashboard';
import { GoalCenter } from './components/GoalCenter';
import { TransactionLedger } from './components/TransactionLedger';
import { Simulator } from './components/Simulator';
import { Settings } from './components/Settings';
import { ContextualAI } from './components/ContextualAI';
import { ColorModeButton } from './components/ui/color-mode';
import { LuLayoutDashboard, LuTarget, LuList, LuZap, LuSettings } from 'react-icons/lu';

export default function App() {
  return (
    <FinancialProvider>
      <Box minH="100vh" bg="bg.muted" py={6}>
        <Container maxW="7xl">
          <Flex align="center" mb={8}>
            <Stack gap={0}>
              <Heading name="app-title" size="2xl" fontWeight="black" letterSpacing="tight" color="teal.600">
                WealthWizard
              </Heading>
              <Text fontSize="sm" color="fg.muted" fontWeight="medium">
                AI-Powered Financial Orchestration
              </Text>
            </Stack>
            <Spacer />
            <Flex align="center" gap={4}>
              <ContextualAI />
              <ColorModeButton />
            </Flex>
          </Flex>

          <Tabs.Root defaultValue="dashboard" variant="enclosed" colorPalette="teal">
            <Tabs.List bg="bg.panel" p={1} borderRadius="lg" mb={6} shadow="sm">
              <Tabs.Trigger value="dashboard">
                <LuLayoutDashboard />
                Dashboard
              </Tabs.Trigger>
              <Tabs.Trigger value="goals">
                <LuTarget />
                Goals
              </Tabs.Trigger>
              <Tabs.Trigger value="ledger">
                <LuList />
                Ledger
              </Tabs.Trigger>
              <Tabs.Trigger value="simulator">
                <LuZap />
                Simulator
              </Tabs.Trigger>
              <Tabs.Trigger value="settings">
                <LuSettings />
                Settings
              </Tabs.Trigger>
            </Tabs.List>

            <Tabs.Content value="dashboard">
              <NexusDashboard />
            </Tabs.Content>
            <Tabs.Content value="goals">
              <GoalCenter />
            </Tabs.Content>
            <Tabs.Content value="ledger">
              <TransactionLedger />
            </Tabs.Content>
            <Tabs.Content value="simulator">
              <Simulator />
            </Tabs.Content>
            <Tabs.Content value="settings">
              <Settings />
            </Tabs.Content>
          </Tabs.Root>
        </Container>
      </Box>
    </FinancialProvider>
  );
}


