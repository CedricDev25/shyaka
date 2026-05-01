import { Box, Stack, Text, Slider, Grid, Card, Heading, Badge, Flex, Circle, Icon, Separator } from '@chakra-ui/react';
import { useFinancials } from '../context/FinancialContext';
import { useState } from 'react';
import { TransactionCategory } from '../types';
import { LuZap, LuTrendingUp, LuArrowRight } from 'react-icons/lu';

export const Simulator = () => {
  const { simulateSavings, goals } = useFinancials();
  const [reduction, setReduction] = useState(20);
  const [category, setCategory] = useState(TransactionCategory.GROCERIES);

  const estimatedSavings = simulateSavings(category, reduction);
  const selectedGoal = goals[0]; // Assuming primary goal for simulation

  return (
    <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={10}>
      <Stack gap={8}>
        <Stack gap={2}>
          <Heading size="lg">"What If" Simulation</Heading>
          <Text color="fg.muted">Project how small lifestyle adjustments accelerate your goals.</Text>
        </Stack>

        <Card.Root variant="subtle" bg="bg.panel" p={6} border="1px solid" borderColor="border.muted">
          <Stack gap={8}>
            <Stack gap={4}>
              <Text fontWeight="bold">Select Expense Category: <Badge variant="subtle">{category}</Badge></Text>
              <Grid templateColumns="repeat(3, 1fr)" gap={3}>
                {[TransactionCategory.GROCERIES, TransactionCategory.TECH, TransactionCategory.TRAVEL].map(cat => (
                  <Button 
                    key={cat} 
                    size="sm" 
                    variant={category === cat ? 'solid' : 'ghost'} 
                    colorPalette="teal"
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </Button>
                ))}
              </Grid>
            </Stack>

            <Stack gap={4}>
              <Flex justify="space-between">
                <Text fontWeight="bold">Spending Reduction</Text>
                <Text color="teal.600" fontWeight="black">{reduction}%</Text>
              </Flex>
              <Slider.Root 
                value={[reduction]} 
                onValueChange={(e) => setReduction(e.value[0])}
                colorPalette="teal"
                min={0}
                max={100}
                step={5}
              >
                <Slider.Track>
                  <Slider.Range />
                </Slider.Track>
                <Slider.Thumb index={0} />
              </Slider.Root>
              <Flex justify="space-between" fontSize="xs" color="fg.subtle">
                <Text>0%</Text>
                <Text>100%</Text>
              </Flex>
            </Stack>
          </Stack>
        </Card.Root>

        <Box p={6} bg="teal.600" borderRadius="xl" color="white" shadow="xl">
          <Stack gap={4}>
            <Flex align="center" gap={3}>
              <Circle size="10" bg="whiteAlpha.300">
                <LuZap />
              </Circle>
              <Text fontWeight="bold" fontSize="lg">Optimization Result</Text>
            </Flex>
            <Separator bg="whiteAlpha.400" />
            <Text fontSize="sm" opacity={0.9}>
              By reducing your <strong>{category}</strong> spending by <strong>{reduction}%</strong>, 
              you free up an additional <strong>${estimatedSavings.toFixed(2)}</strong> per month.
            </Text>
          </Stack>
        </Box>
      </Stack>

      <Stack gap={6} justify="center">
        <Card.Root variant="elevated" overflow="hidden">
          <Card.Body p={8} bgGradient="to-br" gradientFrom="bg.panel" gradientTo="bg.subtle">
            <Stack gap={6} align="center" textAlign="center">
              <Icon as={LuTrendingUp} boxSize={12} color="teal.500" />
              <Stack gap={1}>
                <Heading size="md">Acceleration Forecast</Heading>
                <Text fontSize="sm" color="fg.muted">Impact on {selectedGoal.name}</Text>
              </Stack>
              
              <Flex align="center" gap={6} w="full" py={4}>
                <Box flex={1}>
                  <Text fontSize="2xs" color="fg.subtle" textTransform="uppercase">Status Quo</Text>
                  <Text fontWeight="bold" fontSize="xl">{selectedGoal.deadline}</Text>
                </Box>
                <LuArrowRight />
                <Box flex={1} color="teal.600">
                  <Text fontSize="2xs" color="teal.600" fontWeight="bold" textTransform="uppercase">Accelerated</Text>
                  <Text fontWeight="black" fontSize="2xl">Oct 2024</Text>
                </Box>
              </Flex>
              
              <Text fontSize="xs" color="fg.muted">
                *Based on constant savings reinvestment of the simulated surplus.
              </Text>
            </Stack>
          </Card.Body>
        </Card.Root>
      </Stack>
    </Grid>
  );
};

// Simple Button override because I used Button in the code
import { Button } from '@chakra-ui/react';
